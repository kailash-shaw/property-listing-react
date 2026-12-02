# Assessment Coverage Checklist

| Requirement from brief | Implementation |
|---|---|
| React + Vite + TypeScript | `package.json`, `vite.config.ts`, `src/` |
| Bootstrap 5 with Sass build | `src/styles/theme.scss` |
| TanStack Query | `src/hooks/useProperties.ts`, `src/main.tsx` |
| Reusable typed PropertyCard | `src/components/PropertyCard.tsx` |
| Name, location, token price, supply, available tokens | PropertyCard |
| Under-20% indicator driven by data | Calculated from `availableTokens / totalSupply` |
| View Property button | Opens `PropertyDetailsModal` |
| Fetch properties using query pattern | `useProperties` calls `getProperties` mock API |
| Responsive 3/2/1 grid | Bootstrap `row-cols-1 row-cols-md-2 row-cols-lg-3` |
| Minimum yield filter | `PropertyFilters` + page filter state |
| Location select | `PropertyFilters` + derived location options |
| Loading, empty, error states | `PropertyListingPage` |
| Pending KYC banner | `alert-warning` |
| Rejected KYC banner | `alert-danger` |
| Approved KYC renders nothing | `KYCStatusBanner` returns `null` |
| Sass primary, radius, font overrides | `src/styles/theme.scss` |
| No custom CSS framework | Bootstrap only |
| TypeScript, no `any` | Strict TypeScript configuration |
| README one-command run | `README.md` (`npm install && npm run dev`) |
| CSS Governance note 150–250 words | `CSS_GOVERNANCE.md` |
| AI usage review 300–500 words and prompts | `AI_USAGE_REVIEW.md` |

## Reviewer test path

1. Run `npm install`, then `npm run dev`.
2. Observe the pending KYC banner. Change the demo KYC selector to rejected and approved.
3. Confirm three properties render on wide desktop, two at tablet width, and one on mobile.
4. Set minimum yield to `7` and verify the listing narrows to the matching property records.
5. Select a location and verify filtering; use Clear filters to reset.
6. Check that the JVC Studio card shows the low-availability warning because 12 / 2000 is below 20%.
7. Click View Property and close the details dialog.
8. Run `npm run typecheck` and `npm run build`.
