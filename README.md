# Property Listing — Stage 2 Assessment

A React + Vite + TypeScript implementation of the VidyaTechLabs / Stage 2 property listing task.

## Technology

- React 18 + TypeScript (strict mode)
- Vite
- Bootstrap 5 with Sass theme overrides
- TanStack Query v5
- Mock property API (no backend, as required)

## Run locally

Prerequisite: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

One-command reviewer path after installing dependencies:

```bash
npm install && npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

Type checking:

```bash
npm run typecheck
```

## Implemented assessment requirements

### 1. `PropertyCard`

Reusable typed component at `src/components/PropertyCard.tsx`. It displays the property name, location, price per token, total supply, available tokens, yield, availability progress, and a View Property action.

The low-availability state is derived from `availableTokens / totalSupply`. A warning badge and warning progress bar appear when the remaining supply is below 20%; the threshold is not encoded into the mock data.

### 2. `PropertyListingPage`

`src/pages/PropertyListingPage.tsx` consumes `useProperties`, which uses TanStack Query to call the mock `getProperties` API. The API function is isolated in `src/api/properties.ts` and can be replaced with a real `GET /properties` request later.

The Bootstrap grid uses:

- 1 column on mobile (`row-cols-1`)
- 2 columns from the medium breakpoint (`row-cols-md-2`)
- 3 columns from the extra-large breakpoint (`row-cols-xl-3`)

Filters include a numeric minimum-yield input and a location select. Loading, error, and empty-result states are explicit.

### 3. `KYCStatusBanner`

`src/components/KYCStatusBanner.tsx` follows the assessment text:

- `pending`: Bootstrap `alert-warning`
- `rejected`: Bootstrap `alert-danger`
- `approved`: renders nothing

The demo status selector in the page header allows the reviewer to verify all three states. In a production app, the status would come from the authenticated investor profile API.

## Bootstrap theme governance

Theme overrides are declared in `src/styles/theme.scss` **before** the Bootstrap Sass import. The primary colour, border radius, and font family are controlled by Sass variables. Components use Bootstrap classes and contextual utilities rather than duplicating theme colours in component CSS.

See [CSS_GOVERNANCE.md](./CSS_GOVERNANCE.md) for the requested governance note and white-label approach.

## Project structure

```text
src/
  api/
    properties.ts
  components/
    KYCStatusBanner.tsx
    PropertyCard.tsx
    PropertyDetailsModal.tsx
    PropertyFilters.tsx
  data/
    mockProperties.ts
  hooks/
    useProperties.ts
  pages/
    PropertyListingPage.tsx
  styles/
    theme.scss
  types/
    property.ts
  App.tsx
  main.tsx
```

## Notes and assumptions

- The assessment explicitly says not to build a backend. The project therefore uses the exact supplied mock property data.
- `getProperties()` simulates a short network delay so the loading state can be observed.
- The error state and retry action are implemented, although the supplied local mock API succeeds by default.
- “View Property” opens a typed details dialog. It does not initiate an investment.
- The demo KYC selector is included to make the three banner states reviewable without a backend.
- No custom CSS framework is used. Bootstrap 5 is the only UI framework.
