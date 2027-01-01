# Hooks

- [Actions](#actions)
- [Filters](#filters)

## Actions

### `wptelegram_login_upgrade_error`

*Upgrade to a specific version*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$error` |  | 
`$version` | `string` | The plugin version to upgrade to.

**Changelog**

Version | Description
------- | -----------
`1.5.1` | 

Source: [src/includes/Upgrade.php](../src/includes/Upgrade.php), [line 85](../src/includes/Upgrade.php#L85-L108)

### `wptelegram_login_init`

*Fires before the login process starts.*


Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 50](../src/shared/LoginHandler.php#L50-L53)

### `wptelegram_login_pre_save_user_data`

*Fires before the user data is saved after validation.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$auth_data` | `array` | The authenticated user data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 77](../src/shared/LoginHandler.php#L77-L82)

### `wptelegram_login_after_save_user_data`

*Fires after the user data is authenticated and saved.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.
`$auth_data` | `array` | The authenticated user data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 86](../src/shared/LoginHandler.php#L86-L92)

### `wptelegram_login_before_user_login`

*Fires before the user is logged in after the data is authenticated and saved.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 105](../src/shared/LoginHandler.php#L105-L110)

### `wptelegram_login_after_user_login`

*Fires after the user is successfully logged in.*

- [Examples](./examples/after_user_login.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 117](../src/shared/LoginHandler.php#L117-L124)

### `wptelegram_login`

*Fires after the user has successfully logged in.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$user_login` | `string` | Username.
`$user` | `\WP_User` | WP_User object of the logged-in user.

**Changelog**

Version | Description
------- | -----------
`1.3.4` | 

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 139](../src/shared/LoginHandler.php#L139-L147)

### `wptelegram_login_before_redirect`

*Fires before the user is redirected after the login.*

- [Examples](./examples/before_redirect.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$user` | `\WP_User` | The logged in user.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 156](../src/shared/LoginHandler.php#L156-L163)

### `wptelegram_login_pre_insert_user`

*Fires before the user is inserted into the database.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$userdata` | `array` | The user data inserted into the database.
`$auth_data` | `array` | The user data from Telegram.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 766](../src/shared/LoginHandler.php#L766-L772)

### `wptelegram_login_after_insert_user`

*Fires after the user is successfully inserted into the database.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.
`$userdata` | `array` | The user data inserted into the database.
`$auth_data` | `array` | The user data from Telegram.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 780](../src/shared/LoginHandler.php#L780-L787)

### `wptelegram_login_after_update_user`

*Fires after the user is successfully updated in the database.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.
`$userdata` | `array` | The user data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 818](../src/shared/LoginHandler.php#L818-L824)

### `wptelegram_login_after_update_user_meta`

*Fires after the user meta is updated.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$wp_user_id` | `int` | The WordPress user ID.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 843](../src/shared/LoginHandler.php#L843-L848)

## Filters

### `wptelegram_login_web_app_login_data`

*Filters the data for the web app login.*

This can be used to customize the messages etc. for the web app login UI.

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$data` | `array` | The data for the web app login.

Source: [src/includes/AssetManager.php](../src/includes/AssetManager.php), [line 274](../src/includes/AssetManager.php#L274-L281)

### `wptelegram_login_language_options`

*Filters the language options for the settings page.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$data` | `array` | The language options.
`$translations` | `array` | The available translations.

Source: [src/includes/AssetManager.php](../src/includes/AssetManager.php), [line 410](../src/includes/AssetManager.php#L410-L416)

### `wptelegram_login_get_user_by_telegram_id`

*Filter the user found by its Telegram ID.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$user` | `\WPTelegram\Login\includes\WP_User\|false` | The user object or false.
`$tg_user_id` | `int\|string` | Telegram User ID.

Source: [src/includes/Utils.php](../src/includes/Utils.php), [line 111](../src/includes/Utils.php#L111-L117)

### `wptelegram_login_intercept_request_on`

*Filter the hook and priority to use for intercepting the login request.*

- [Examples](./examples/intercept_request_on.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$hook_and_priority` | `array` | A tuple containing the hook name and priority.

Source: [src/includes/Utils.php](../src/includes/Utils.php), [line 131](../src/includes/Utils.php#L131-L138)

### `wptelegram_login_redirect_to`

*Filters the redirect URL for the login button*

It can be used to fix the wrong URL in case the website is in subdirectory and the URL is invalid.

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$redirect_to` | `string` | The redirect URL.

**Changelog**

Version | Description
------- | -----------
`1.0.0` | 

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 133](../src/shared/Shared.php#L133-L142)

### `wptelegram_login_telegram_callback_url`

*Filters the callback URL for the login button*

It can be used to fix the wrong URL in case the website is in subdirectory and the URL is invalid.

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$callback_url` | `string` | The callback URL.

**Changelog**

Version | Description
------- | -----------
`1.0.0` | 

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 162](../src/shared/Shared.php#L162-L171)

### `wptelegram_login_show_if_user_connected`

*Filters whether to show the button if user is already connected.*

- [Examples](./examples/show_if_user_connected.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$show_if_connected` | `bool` | Whether to show the button if user is already connected.
`$current_user_telegram_id` | `int` | The current user's Telegram ID.

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 226](../src/shared/Shared.php#L226-L234)

### `wptelegram_login_show_if_user_is`

*Filters when to show the login button*

Possible values:
"logged_out", "logged_in", "author", "subscriber" etc.

You can also pass a user role e.g "editor" or a comma separated list or an array of roles
to display the button for specific user roles

Passing an empty value will display the button
for both logged in and logged out users

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$show_if_user_is` | `string` | When to show the button.

**Changelog**

Version | Description
------- | -----------
`1.0.0` | 

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 240](../src/shared/Shared.php#L240-L256)

### `wptelegram_login_use_telegram_avatar`

*Filters whether to use the Telegram avatar.*

Pass `false` to disable the Telegram avatar.

- [Examples](./examples/use_telegram_avatar.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$use_telegram_avatar` | `bool` | Whether to use the Telegram avatar.
`$url` | `string` | Avatar URL.
`$id_or_email` | `mixed` | user id or email.

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 315](../src/shared/Shared.php#L315-L326)

### `wptelegram_login_custom_avatar_url`

*Filters the custom avatar URL.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$avatar_url` | `string` | The custom avatar URL.
`$url` | `string` | Avatar URL.
`$id_or_email` | `mixed` | user id or email.

Source: [src/shared/Shared.php](../src/shared/Shared.php), [line 360](../src/shared/Shared.php#L360-L367)

### `wptelegram_login_validation_query_params`

*Filter the validation query parameters that the plugin uses.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$validation_query_params` | `array` | The validation query parameters.
`$input` | `array` | The input data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 227](../src/shared/LoginHandler.php#L227-L233)

### `wptelegram_login_clean_input`

*Filter the cleaned input from the login request.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$clean_input` | `array` | The cleaned input.
`$input` | `array` | The input data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 237](../src/shared/LoginHandler.php#L237-L243)

### `wptelegram_login_valid_auth_data`

*Filter the validated auth data.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$auth_data` | `array` | The valid auth data.
`$input_data` | `array` | The input data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 291](../src/shared/LoginHandler.php#L291-L297)

### `wptelegram_login_hash_auth_data`

*Filter the generated hash for the incoming auth data.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$generated_hash` | `string` | The generated hash.
`$auth_data` | `array` | The auth data received.
`$secret_key` | `string` | The secret key.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 325](../src/shared/LoginHandler.php#L325-L332)

### `wptelegram_login_get_secret_key`

*Filter the secret key for the data source.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$secret_key` | `string` | The secret key.
`$data_source` | `string` | The data source.
`$bot_token` | `string` | The bot token.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 371](../src/shared/LoginHandler.php#L371-L378)

### `wptelegram_login_random_email_host`

*Filter the host for the random email.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$host` | `string` | The host for the random email.
`$user` | `\WP_User` | The current user.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 392](../src/shared/LoginHandler.php#L392-L398)

### `wptelegram_login_random_email_user`

*Filter the username for the random email.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$random_user` | `string` | The username for the random email.
`$user` | `\WP_User` | The current user.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 401](../src/shared/LoginHandler.php#L401-L407)

### `wptelegram_login_random_email`

*Filter the randomly generated email.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$random_email` | `string` | The random email.
`$user` | `\WP_User` | The current user.
`$random_user` | `string` | The username for the random email.
`$host` | `string` | The host for the random email.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 411](../src/shared/LoginHandler.php#L411-L419)

### `wptelegram_login_disable_signup`

*Filters whether to disable sign up via Telegram.*

It means that the user must first create an account and connect it to Telegram to be able to use Telegram Login.

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$disable_signup` | `bool` | Whether to disable sign up via Telegram.
`$auth_data` | `array` | The user data from Telegram.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 496](../src/shared/LoginHandler.php#L496-L504)

### `wptelegram_login_always_update_user_data`

*Whether to always update the existing user data.*

Pass `false` if you do not want to update user profile for existing users.

- [Examples](./examples/always_update_user_data.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$always_update` | `bool` | Whether to always update the user data.
`$auth_data` | `array` | The user data from Telegram.
`$existing_user_id` | `int\|null` | Existing WP User ID.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 543](../src/shared/LoginHandler.php#L543-L554)

### `wptelegram_login_save_user_data`

*Filter the user data before saving the user in the database.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$auth_data` | `array` | The user data from Telegram.
`$wp_user_id` | `int\|null` | Existing WP User ID.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 719](../src/shared/LoginHandler.php#L719-L725)

### `wptelegram_login_unique_username`

*Filter the unique username before creating the user.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$unique_username` | `string` | The unique username.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 744](../src/shared/LoginHandler.php#L744-L749)

### `wptelegram_login_insert_user_data`

*Filter the user data before inserting the user into the database.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$userdata` | `array` | The user data to insert into the database.
`$auth_data` | `array` | The user data from Telegram.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 758](../src/shared/LoginHandler.php#L758-L764)

### `wptelegram_login_update_user_data`

*Filter the user data before updating the user in the database.*

- [Examples](./examples/update_user_data.md)

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$userdata` | `array` | The user data.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 798](../src/shared/LoginHandler.php#L798-L805)

### `wptelegram_login_user_redirect_to`

*Filter the redirect URL after login.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$redirect_to` | `string` | The redirect URL.
`$user` | `\WP_User` | The logged in user.

Source: [src/shared/LoginHandler.php](../src/shared/LoginHandler.php), [line 891](../src/shared/LoginHandler.php#L891-L897)

### `widget_title`

*Filters the widget title.*

**Arguments**

Argument | Type | Description
-------- | ---- | -----------
`$title` | `string` | The widget title. Default 'Pages'.
`$instance` | `array` | Array of settings for the current widget.
`$this->id_base` |  | 

**Changelog**

Version | Description
------- | -----------
`1.0.0` | 

Source: [src/shared/widgets/Primary.php](../src/shared/widgets/Primary.php), [line 46](../src/shared/widgets/Primary.php#L46-L55)


<p align="center"><a href="https://github.com/pronamic/wp-documentor"><img src="https://cdn.jsdelivr.net/gh/pronamic/wp-documentor@main/logos/pronamic-wp-documentor.svgo-min.svg" alt="Pronamic WordPress Documentor" width="32" height="32"></a><br><em>Generated by <a href="https://github.com/pronamic/wp-documentor">Pronamic WordPress Documentor</a> <code>1.2.0</code></em><p>

