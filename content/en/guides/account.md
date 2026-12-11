---
title: "Sign Up & Sign In"
summary: "Register with email or sign in with a LinuxDo, Google or GitHub account, clear human and email verification, reset a password and fix failed authorization."
icon: shield-check
sort: 1
---

# Account registration and login

Have an email inbox you can access, or an account with a provider offered on the page. If you already have a CDKAPI account, [sign in](https://cdkapi.com/sign-in) instead of registering again.

## Register with email

1. Open [registration](https://cdkapi.com/sign-up).
2. Enter a username (3–32 letters, digits, underscores or hyphens) and email address.
3. Complete the human verification, request an email code, and enter the six-digit code.
4. Set and confirm a password: 8–72 bytes, including at least one letter and one digit. ASCII letters, digits and punctuation each use one byte.
5. Fill in the invitation code as required, read and accept the agreements, then create the account.

**Success check:** you reach the [dashboard](https://cdkapi.com/dashboard/overview) and can open Wallet and API Keys.

![Email registration fields and provider sign-up buttons](/img/guides/account-register.jpg)

*Figure 1: Choose a provider at the top or complete the email form, verification and consent below.*

## Use a third-party account

Registration offers providers such as LinuxDo, Google and GitHub; use the options currently available on the page. Complete the invitation, agreement and human-verification requirements, then choose a provider and authorize the sign-in. You will return to CDKAPI afterward.

You do not need to fill in the email form's username, verification code or password for this method. For later sign-ins, use the same provider and the same provider account to avoid entering a different CDKAPI account.

::: info
### Invitation codes {.ignore-header}

An invitation link may prefill the code. Follow the page's requirement: a field marked required needs a valid code. See [pricing](/en/guides/pricing) for invitation reward rules.
:::

## Sign in or recover a password

Email users enter the requested account identifier and password on the [login page](https://cdkapi.com/sign-in), then complete verification. Third-party users choose their original provider.

![Login form and Forgot password link](/img/guides/account-login.jpg)

*Figure 2: Enter a username or email, or follow Forgot password? to recovery.*

To reset a forgotten password:

1. Open [password recovery](https://cdkapi.com/forgot-password).
2. Enter the email linked to your account, complete verification and request a code.
3. Enter the code, a new password and its confirmation, then submit.
4. Sign in with the new password. A third-party provider's own password must be managed with that provider.

**Success check:** the reset succeeds and returns you to login; the new password opens your original account.

![Email code and new password fields](/img/guides/account-reset.jpg)

*Figure 3: Recovery is for accounts created with verified email registration, not provider passwords.*

## Troubleshooting

| Situation | What to do |
| --- | --- |
| No email code | Check spelling and spam, wait for the resend countdown, and use the most recent valid code. |
| Expired code or failed verification | Repeat verification and request a new code as prompted. Do not repeatedly submit an old code. |
| Provider authorization fails | Restart from CDKAPI login or registration and select the original account. Record the error if it persists. |
| Unexpected balance or missing keys | Check whether you used another email or provider account before paying again. |
| Invalid invitation | Check the invitation link or ask the inviter; do not guess codes. |

If you still cannot log in, use the [support options](/en/faq/general). Never share passwords or verification codes.

## Next step

Read [Wallet and balance](/en/guides/wallet), then [Models and groups](/en/guides/models). Registration does not itself grant free usage credit.
