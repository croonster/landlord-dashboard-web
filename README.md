# landlord-dashboard-web

React web app for Landlord Dashboard: Vite, React Router, Redux Toolkit (shared store from
`@croonster/landlord-store`), Tailwind, and Amazon Cognito sign-in via Amplify.

Hosted on S3 + CloudFront; the infrastructure lives in `landlord-dashboard-infra`.

## Run locally

Start the API first (`pnpm dev:local` in landlord-dashboard-api), then:

```sh
export NODE_AUTH_TOKEN=ghp_...   # GitHub token with read:packages
cp .env.example .env.local       # local sign-in, API on localhost:3000
pnpm install
pnpm dev                         # http://localhost:5173
```

With `VITE_AUTH_MODE=local` the app skips Cognito and signs in as the API's sample user.
It only works in `pnpm dev`; production builds always use Cognito.

## Security notes

- Cognito tokens are held in memory only, never in localStorage. Reloading the page asks for sign-in again.
- CloudFront adds security headers (CSP, HSTS) via a response headers policy defined in the infra repo.

## Pages

- Dashboard: profit, Section 24 reduction and estimated tax for the selected tax year
- Properties
- Income and expenses
