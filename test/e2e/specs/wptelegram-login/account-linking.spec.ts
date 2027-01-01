import { createHash, createHmac } from 'node:crypto';
import type { Browser, Page } from '@playwright/test';
import { expect, test } from '@wordpress/e2e-test-utils-playwright';
import { REST } from '@wpsocio/e2e-utils';
import { TEST_BOT_TOKEN, TEST_BOT_USERNAME } from '../../utils/constants.js';

const PASSWORD = 'e2e-Password-123!';

/**
 * Get a login callback path with the data signed the way Telegram does it.
 */
function getCallbackPath(
	id: number,
	{ firstName = 'John', username = '', redirectTo = '' } = {},
) {
	const data: Record<string, string> = {
		id: `${id}`,
		first_name: firstName,
		auth_date: `${Math.floor(Date.now() / 1000)}`,
		...(username && { username }),
	};
	const checkString = Object.entries(data)
		.map(([key, value]) => `${key}=${value}`)
		.sort()
		.join('\n');

	const hash = createHmac(
		'sha256',
		createHash('sha256').update(TEST_BOT_TOKEN).digest(),
	)
		.update(checkString)
		.digest('hex');

	return `/?${new URLSearchParams({ action: 'wptelegram_login', redirect_to: redirectTo, ...data, hash })}`;
}

test.describe('Account linking', () => {
	let rest: REST;
	let userIds: Array<number> = [];
	let username: string;
	let telegramId: number;
	let page: Page;

	/**
	 * Open a page in a separate session, without the default admin login.
	 */
	async function newSession(browser: Browser, baseURL?: string) {
		const context = await browser.newContext({
			baseURL,
			storageState: { cookies: [], origins: [] },
		});
		return await context.newPage();
	}

	async function getLoggedInUser(target: Page) {
		await target.goto('/wp-admin/profile.php');
		return await target.locator('#user_login').inputValue();
	}

	async function connect(target: Page, id: number, username = '') {
		await target.goto(getCallbackPath(id, { username }));
		await target.getByRole('button', { name: 'Connect' }).click();
		await expect(target.getByRole('button', { name: 'Connect' })).toHaveCount(
			0,
		);
	}

	test.beforeAll(async ({ requestUtils }) => {
		rest = new REST(requestUtils);
		await requestUtils.activatePlugin('wp-telegram-login');
		// The first request on a fresh install only runs the upgrade.
		await requestUtils.rest({ path: '/wp/v2/users/me' });
	});

	test.beforeEach(async ({ browser, baseURL, requestUtils }) => {
		await requestUtils.rest({
			method: 'POST',
			path: '/wptelegram-login/v1/settings',
			data: {
				bot_token: TEST_BOT_TOKEN,
				bot_username: TEST_BOT_USERNAME,
				// Allow only the linked accounts to log in.
				disable_signup: true,
			},
		});

		telegramId = Date.now();
		username = `linker${telegramId}`;

		const user = await requestUtils.rest<{ id: number }>({
			method: 'POST',
			path: '/wp/v2/users',
			data: {
				username,
				email: `${username}@example.com`,
				password: PASSWORD,
				roles: ['administrator'],
			},
		});
		userIds.push(user.id);

		page = await newSession(browser, baseURL);
		await page.goto('/wp-login.php');
		await page.locator('#user_login').fill(username);
		await page.locator('#user_pass').fill(PASSWORD);
		await page.locator('#wp-submit').click();
		await page.waitForURL('**/wp-admin/**');
	});

	test.afterEach(async ({ requestUtils }) => {
		await page?.context().close();

		for (const id of userIds) {
			await requestUtils.rest({
				method: 'DELETE',
				path: `/wp/v2/users/${id}`,
				params: { force: true, reassign: 1 },
			});
		}
		userIds = [];
	});

	test.afterAll(async ({ requestUtils }) => {
		await requestUtils.deactivatePlugin('wp-telegram-login');
		await rest.deleteOption('wptelegram_login');
	});

	test('Should ask for confirmation before linking an account', async ({
		browser,
		baseURL,
	}) => {
		const callback = getCallbackPath(telegramId, {
			firstName: '<b id="injected">John</b>',
		});
		const response = await page.goto(callback);

		expect(response?.status()).toBe(200);
		expect(response?.headers()['x-frame-options']).toBe('SAMEORIGIN');
		await expect(page.locator('body')).toContainText(`${telegramId}`);
		await expect(page.locator('body')).toContainText(username);
		await expect(page.locator('#injected')).toHaveCount(0);

		// Not linked yet, so login should not work.
		const other = await newSession(browser, baseURL);
		await other.goto(callback);
		await expect(other.locator('body')).toContainText(
			'Sign up via Telegram is disabled',
		);
		await other.context().close();
	});

	test('Should not link the account on cancel', async () => {
		await page.goto(getCallbackPath(telegramId));
		await page.getByRole('link', { name: 'Cancel' }).click();
		await page.waitForURL((url) => !url.searchParams.has('hash'));

		// The login data should not be passed on to the next page.
		expect(await page.evaluate(() => document.referrer)).not.toContain('hash');

		// Still not linked, so it should ask again.
		await page.goto(getCallbackPath(telegramId));
		await expect(page.getByRole('button', { name: 'Connect' })).toBeVisible();
	});

	test('Should go to the redirect URL on cancel', async ({ baseURL }) => {
		const home = new URL('/', baseURL).href;

		for (const [redirectTo, expected] of [
			[`${home}?from=cancel`, `${home}?from=cancel`],
			// External URLs are not allowed.
			['https://example.com/', home],
		]) {
			await page.goto(getCallbackPath(telegramId, { redirectTo }));
			await page.getByRole('link', { name: 'Cancel' }).click();
			await page.waitForURL(expected);
		}
	});

	test('Should show the username of the account to be disconnected', async () => {
		await connect(page, telegramId, 'current_user');
		await page.goto(getCallbackPath(telegramId + 1, { username: 'new_user' }));

		await expect(page.locator('body')).toContainText(
			`John (@new_user) with ID ${telegramId + 1}`,
		);
		await expect(page.locator('body')).toContainText(
			`The Telegram account @current_user with ID ${telegramId} is currently connected and will be disconnected.`,
		);
	});

	test('Should link the account on confirmation and allow login', async ({
		browser,
		baseURL,
	}) => {
		await connect(page, telegramId);

		// Should not ask again for the same account.
		await page.goto(getCallbackPath(telegramId));
		await expect(page.getByRole('button', { name: 'Connect' })).toHaveCount(0);

		// Login without any prior session, e.g. via login_url buttons.
		const other = await newSession(browser, baseURL);
		await other.goto(getCallbackPath(telegramId));
		expect(await getLoggedInUser(other)).toBe(username);
		await other.context().close();
	});

	test('Should not replace the linked account without confirmation', async ({
		browser,
		baseURL,
	}) => {
		await connect(page, telegramId);

		await page.goto(getCallbackPath(telegramId + 1));
		await expect(page.getByRole('button', { name: 'Connect' })).toBeVisible();
		await expect(page.locator('body')).toContainText(
			`The Telegram account with ID ${telegramId} is currently connected and will be disconnected.`,
		);

		// The original link should still work.
		const other = await newSession(browser, baseURL);
		await other.goto(getCallbackPath(telegramId));
		expect(await getLoggedInUser(other)).toBe(username);
		await other.context().close();
	});

	test('Should ask again if the linked account changes before confirmation', async () => {
		await page.goto(getCallbackPath(telegramId + 1));

		// Connect another account in a second tab.
		const secondTab = await page.context().newPage();
		await connect(secondTab, telegramId);

		await page.getByRole('button', { name: 'Connect' }).click();
		await expect(page.locator('body')).toContainText(
			`The Telegram account with ID ${telegramId} is currently connected and will be disconnected.`,
		);
	});

	test('Should not log in or sign up if the session ends before confirmation', async () => {
		await page.goto(getCallbackPath(telegramId));
		await page.context().clearCookies();
		await page.getByRole('button', { name: 'Connect' }).click();

		await expect(page.locator('body')).toContainText(
			'Your session has expired',
		);
	});

	test('Should ask again if the confirmation is not valid for the account', async () => {
		await page.goto(getCallbackPath(telegramId));
		const nonceField = page.locator(
			'input[name="_wptelegram_login_link_nonce"]',
		);
		const nonce = await nonceField.inputValue();

		for (const value of [nonce, 'invalid']) {
			await page.goto(getCallbackPath(telegramId + 1));
			await nonceField.evaluate((el: HTMLInputElement, newValue) => {
				el.value = newValue;
			}, value);
			await page.getByRole('button', { name: 'Connect' }).click();
			await page.waitForLoadState();

			// Opening it afresh should still ask for confirmation.
			await page.goto(getCallbackPath(telegramId + 1));
			await expect(page.getByRole('button', { name: 'Connect' })).toBeVisible();
		}
	});
});
