---
title: "Sign Up & Sign In"
seoTitle: "Sign Up & Sign In: Account Registration and Reset | CDKAPI"
summary: "Register with email or sign in with a GitHub or Google account, clear email verification, reset a password and fix failed authorization."
keywords: "cdkapi sign up, cdkapi login, claude code sign up, password reset"
icon: shield-check
sort: 1
---

# Account registration and login

Have an email inbox you can access, or an account with a provider offered on the page. If you already have a CDKAPI account, [sign in](https://cdkapi.com/sign-in) instead of registering again.

## Register with email

1. Open [registration](https://cdkapi.com/sign-up).
2. Fill in a username, password and password confirmation. Passwords are 8–128 characters; for a stronger one, use 15 characters or more with mixed case, digits and symbols.
3. Enter your email, click **Send code**, and enter the six-digit code you receive.
4. Read and accept the agreements, then click **Create account**.

**Success check:** you reach the [dashboard](https://cdkapi.com/dashboard/overview) and can open Wallet and API Keys.

![Email registration fields and provider sign-up buttons](/img/guides/account-register.png)

*Figure 1: The email form is on the right; provider sign-in options are below it.*

## Use a third-party account

Registration offers GitHub and Google. Accept the agreements, then choose the provider and authorize the sign-in. You will return to CDKAPI afterward.

You do not need to fill in the email form's username, verification code or password for this method. For later sign-ins, use the same provider and the same provider account to avoid entering a different CDKAPI account.

## Sign in or recover a password

Email users enter the requested account identifier and password on the [login page](https://cdkapi.com/sign-in), then complete verification. Third-party users choose their original provider.

![Login form and Forgot password link](/img/guides/account-login.png)

*Figure 2: Enter a username or email, or follow Forgot password? to recovery.*

To reset a forgotten password:

1. Open [password recovery](https://cdkapi.com/forgot-password).
2. Enter the email linked to your account and click **Send reset email**.
3. Open the reset link in the email and set a new password.
4. Sign in with the new password. A third-party provider's own password must be managed with that provider.

**Success check:** the reset succeeds and returns you to login; the new password opens your original account.

![Enter email to receive a reset link](/img/guides/account-reset.png)

*Figure 3: Recovery is for accounts created with verified email registration, not provider passwords.*

## Troubleshooting

| Situation | What to do |
| --- | --- |
| No email code | Check spelling and spam, wait for the resend countdown, and use the most recent valid code. |
| Expired code or failed verification | Repeat verification and request a new code as prompted. Do not repeatedly submit an old code. |
| Provider authorization fails | Restart from CDKAPI login or registration and select the original account. Record the error if it persists. |
| Unexpected balance or missing keys | Check whether you used another email or provider account before paying again. |

If you still cannot log in, use the [support options](/en/faq/general). Never share passwords or verification codes.

## Next step

Read [Wallet and balance](/en/guides/wallet), then [Models and groups](/en/guides/models). Registration does not itself grant free usage credit.
