# Phase 4 authentication and authorization audit

**Checked:** 2026-12-23 against this frontend repository. The project owner confirmed the backend identity service is still in development and will provide it later. **Integration status:** awaiting its contract. I do not know its API base URL, endpoints, session transport, MFA methods, invitation/reset token format, role claims, or authorization response format. The repository has no auth client, backend schema, or configuration for those values. Do not infer them from prototype text.

## 4.1 Invitations, account setup, sign-in and recovery

- [Accept Invitation](../src/pages/AcceptInvitation.tsx) renders a fixed invitation and switches pending/accepted/expired/revoked/error states locally. Its accept handler uses a timer and never validates or consumes a token.
- [Account Setup](../src/pages/AccountSetup.tsx) validates a profile/password in the browser, then advances to MFA after a timer. It does not create an account or bind a role.
- [Login](../src/pages/Login.tsx) accepts almost any nonempty email/password pair and advances to a simulated MFA step; the three special emails only simulate errors. Its success screen can navigate to Operations Overview without a session. The Forgot Password action now navigates to the existing recovery page.
- [Forgot Password](../src/pages/ForgotPassword.tsx) and [Reset Password](../src/pages/ResetPassword.tsx) use timers and local success states. No reset request or token consumption reaches a service. Their sign-in links, and [Password Reset Successful](../src/pages/PasswordResetSuccessful.tsx), now navigate to the existing login route.
- Required contract: invitation lookup/acceptance, account setup, sign-in, password-reset request/confirm, safe error codes and payload schemas. The identity service must supply assigned role; the browser must never choose or elevate it.

## 4.2 MFA and recovery codes

- [MFA Setup](../src/pages/MFASetup.tsx) displays a hard-coded illustrative secret and accepts any six-digit code except its error sentinel.
- [MFA Verification](../src/pages/MFAVerification.tsx) accepts hard-coded demo codes; [Login](../src/pages/Login.tsx) also has a separate simulated MFA step.
- [Recovery Codes](../src/pages/RecoveryCodes.tsx) contains synthetic fixed codes and verifies them in browser memory. [Account Setup](../src/pages/AccountSetup.tsx) has a separate hard-coded setup code.
- Required contract: enrollment start/confirm, challenge issue/verify, recovery-code issue/use/rotation, challenge expiry/rate-limit responses and whether a successful challenge creates a session. Real enrollment secrets/codes must come from the provider only, be shown only at the intended step and never shipped in source.

## 4.3 Sessions

- [App](../src/App.tsx) has no session provider or restoration check; route elements render independently of authentication. [App Navigation](../src/components/AppNavigation.tsx) links to a Login screen, not sign-out.
- [My Account](../src/pages/MyAccount.tsx) has local session-revocation UI and a local sign-out action. [Session Expired](../src/pages/SessionExpired.tsx) now directs the user to the login route rather than claiming reauthentication succeeded.
- Required contract: current-session lookup, expiry/refresh behavior, sign-out, revoke-session operation, invalidation response, cookie or token transport, and CSRF rules if cookies are used. On loss of a valid session, clear any in-memory private data and deny protected routes until restoration succeeds.

## 4.4 Routes, restricted actions, evidence and exports

- Every operational page in [App](../src/App.tsx) is directly navigable without a guard. The [Roles & Permissions](../src/pages/RolesPermissions.tsx) matrix is sample data.
- [Proof of Delivery](../src/pages/ProofOfDelivery.tsx) displays evidence access and export messages after timers, with no authorization request. Other pages create client-side CSV exports from local records. A hidden button or route guard cannot secure an API.
- Required contract: role/permission claims; per-operation and per-record authorization; approved evidence view/download URLs or response bodies; export permissions; 401/403 behavior; server audit events. The server must enforce every restricted mutation, evidence access and export even when requests bypass this UI.

## Integration order once the service contract is supplied

1. Add one typed auth client and a session boundary. Restore session before showing protected routes, then wire login, logout and account-state errors.
2. Wire invitation/account setup and password recovery to confirmed service operations.
3. Replace all demo MFA and recovery-code handlers with the provider's challenge flow.
4. Apply route permission checks for user guidance, and connect restricted mutations, evidence and exports to server-authorized operations. Verify direct URL access, expiry/revocation, 401/403, retry and duplicate submission.

The Phase 3 [domain contract](logistics-domain.md) supplies intended logistics roles and actions. It is not an identity-provider API contract.
