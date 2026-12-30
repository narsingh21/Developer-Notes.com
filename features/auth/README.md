# Authentication feature

The browser uses Axios to call the same-origin `/api/auth` routes. Those Next.js
route handlers forward only the supported authentication operations to the
backend, so the JWT cookie stays HttpOnly and is never read by client code.
TanStack Query caches the current user; it does not store the JWT.

## Backend contract

The proxy defaults to `http://127.0.0.1:8000/api/v1/auth` and these relative paths:

| Operation | Method | Backend path | Request |
| --- | --- | --- | --- |
| Sign in | `POST` | `signin` | `{ "email": "...", "password": "..." }` |
| Sign up | `POST` | `signup` | `{ "name": "...", "email": "...", "password": "..." }` |
| Current user | `GET` | `me` | Auth cookie |

The sign-in response may contain `access_token`, `token_type`, and `user`.
The proxy stores `access_token` in an HttpOnly cookie and removes it from the
browser response. The sign-up response should set the JWT in an HttpOnly cookie.
The current-user response should be a user object or contain one under `user` or
`data.user`; at least one of `id`, `name`, `username`, or `email` is required.
Sign-in and sign-up requests must use JSON. The backend should validate request
data and set appropriate `SameSite` and `Secure` cookie attributes.

Configure the server-side proxy with `AUTH_API_URL`,
`AUTH_API_SIGN_IN_PATH`, `AUTH_API_SIGN_UP_PATH`, and `AUTH_API_ME_PATH` if the
backend uses a different base URL or route naming. Set `AUTH_COOKIE_NAME` to the
JWT cookie's actual name if it is not `access_token`.

Development values are kept in the ignored `.env.local` and `.env.dev` files.
Next.js loads `.env.local` automatically. `.env.dev` is a development reference
and is not an automatic Next.js environment file; copy or set its values in
`.env.local` when using a custom development environment. Never put passwords,
JWTs, or other credentials in `NEXT_PUBLIC_*` variables.

Sign out currently expires the configured cookie in the browser. Since the
backend does not yet provide a logout endpoint, this does not revoke a copied
JWT; the token remains valid until it expires. Protected backend operations
must independently validate the JWT.
