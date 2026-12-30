# Kanopy Project Finder

An internal web app for searching government and software development projects.
Built with Next.js, React, and Tailwind CSS.

## Run locally

Requires Node.js 18.18 or later.

```bash
npm install
cp .env.example .env.local   # then set COOKIE_ENCRYPTION_KEY
npm run dev
```

Generate a key with `openssl rand -base64 32`. Open http://localhost:3000.

## Manage who can sign in

The allowlist is in `src/config/authorized-users.ts`.

To add someone, run this and paste the entry it prints into the list:

```bash
npm run user:create -- name@company.com "Full Name"
```

To remove someone, delete their entry. Deploy the change for it to take effect;
their existing sessions then stop working.

The optional `DEMO_EMAIL` and `DEMO_PASSWORD` variables show a login on the
sign-in page. Anyone who can open the page can then sign in, so only set them for
an open demo. Remove the `demo@kanopy.example` account before real use.

## Where things are

| Path | Purpose |
| --- | --- |
| `src/config/authorized-users.ts` | Allowlist |
| `src/data/projects.ts` | Sample projects (fictional) |
| `src/lib/projects.ts` | Reads project data; checks the session first |
| `src/lib/auth.ts`, `src/lib/session.ts` | Sessions and access checks |
| `src/middleware.ts` | Redirects signed-out visitors to login |
| `src/components/projects/` | Search, cards, and statistics |

## Deploying

- Set `COOKIE_ENCRYPTION_KEY` in the host's environment.
- Serve over HTTPS. The session cookie is not sent over plain HTTP in production.
- Add rate limiting for login attempts at the proxy or host. The app has none.
