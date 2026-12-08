# landlord-dashboard-web

React web app for Landlord Dashboard: Vite, React Router, Redux Toolkit (shared store from
`@croonster/landlord-store`), Tailwind, and Amazon Cognito sign-in via Amplify.

Hosted on S3 + CloudFront; the infrastructure lives in `landlord-dashboard-infra`.

## Run locally

```sh
cp .env.example .env.local   # fill in the API URL and Cognito ids from the dev stack outputs
export NODE_AUTH_TOKEN=...   # GitHub token with read:packages
pnpm install
pnpm dev
```

## Security notes

- Cognito tokens are held in memory only, never in localStorage. Reloading the page asks for sign-in again.
- CloudFront adds security headers (CSP, HSTS) via a response headers policy defined in the infra repo.

## Pages

- Dashboard: profit, Section 24 reduction and estimated tax for the selected tax year
- Properties
- Income and expenses
