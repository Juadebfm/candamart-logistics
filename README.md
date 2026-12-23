# Cadna Mart Logistics frontend

React, TypeScript and Vite prototype for logistics operations. The screens use illustrative local data; they do not connect to a backend. The [development checklist](cleanup.md) tracks verified cleanup work, and the [domain contract](docs/logistics-domain.md) describes the intended logistics rules.

## Local setup

Verification in this review used Node.js 24.14.0 and npm 11.9.0. Install the locked dependencies, then start Vite:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The `/` route opens the login prototype.

## Verification

```sh
npm run typecheck
npm run lint
npm run build
npm test
```

`npm run build` writes the static site to `dist/`. To serve that build locally, run `npm run preview` and open the URL it prints. `npm test` runs the capacity, pricing, scheduling, local status and report tests with Node's built-in test runner. The narrower `npm run test:quote` and `npm run test:reports` commands remain available.

The prototype is not production connected. Financial report amounts are unavailable where shipment samples have no linked charges or costs. Authentication and operational actions remain local demonstrations until the backend contract is supplied.

## Static hosting

No hosting provider or deployment pipeline is configured in this repository. The build output is `dist/`; publish that directory at the origin root. Vite currently uses root-relative asset paths, and React Router uses browser history. Configure the host to serve existing asset files directly and return `index.html` for application paths such as `/operations-overview` and `/analytics-overview`. Do not rewrite missing asset requests to HTML.

Before sharing a deployment, run the verification commands above and confirm that `/`, a direct refresh of an application route, the menu navigation and a sample report CSV download work on the chosen host. The build and local preview do not validate provider-specific rewrites or any backend behavior.

For rollback, retain the previous known-good `dist/` release artifact. If the new static release fails, republish that artifact, restore any matching host rewrite configuration, invalidate cached HTML where the host caches it, and recheck `/` and a direct application route. The exact publish and rollback commands depend on the hosting provider, which has not been selected.

See the [frontend readiness review](docs/frontend-readiness.md) for outstanding UI release issues and the validation boundary.
