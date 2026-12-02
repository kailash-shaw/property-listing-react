# AI Usage Review

> Before submitting, edit this review so it accurately describes the tools and checks you personally performed. Do not claim testing or verification that you did not do.

## Tools used

- ChatGPT: used to interpret the assessment, plan the component architecture, draft implementation guidance, and prepare documentation.
- [Add or remove any other AI coding tools actually used.]

## Key prompts

1. “Review the attached  Stage 2 React/TypeScript assessment and extract every functional, technical, styling, and delivery requirement into a checklist. Do not add a backend.”
2. “Create a React + Vite + TypeScript application using Bootstrap 5 with Sass theme overrides and TanStack Query. Use the exact mock property data from the assessment.”
3. “Implement a reusable typed PropertyCard that calculates remaining token percentage from availableTokens / totalSupply and visually highlights values below 20%.”
4. “Implement a property listing page with TanStack Query, responsive Bootstrap grid, minimum-yield and location filters, and explicit loading, empty, and error states.”
5. “Implement a typed KYC status banner using Bootstrap alert-warning and alert-danger contextual classes, and render nothing for approved status.”
6. “Review the code for strict TypeScript, theme-variable governance, responsive behavior, accessibility, and assessment coverage. Identify assumptions and anything that needs manual verification.”

## Critical review (300–500 words)

AI was useful for converting the assessment document into a practical implementation plan and for identifying the boundaries of the task. In particular, it helped organise the work around three independent React components: a reusable property card, a listing page that owns filtering and query state, and a KYC status banner. It also helped keep the required stack visible throughout the implementation: React, Vite, TypeScript, Bootstrap 5 with Sass, and TanStack Query. The supplied property records were retained as mock data, and no backend was introduced because the assessment explicitly prohibits building one.

One useful suggestion was to derive low availability from the data rather than hardcode a warning for a particular property. The card calculates available-token percentage using available tokens divided by total supply and applies the warning presentation when the result is below 20%. AI also reinforced that loading, error, and empty results are different user states and should be handled explicitly. For the KYC banner, the implementation uses Bootstrap's contextual warning and danger alert classes, while the approved state renders no banner.

AI-generated output still required engineering judgment. A generated interface can look complete while leaving assumptions hidden—for example, a mock API is not a live `GET /properties` integration, and a simulated delay does not prove behavior against real network failures. The demo KYC selector is a review aid, not authentication or a real investor-status integration. Likewise, the property details dialog is only a demonstration of the View Property action and does not represent an investment workflow.

I kept the data types explicit and avoided the TypeScript `any` type. I centralised Bootstrap Sass overrides so the primary colour, radius, and font family are controlled from the theme layer rather than repeated across components. I also included documentation describing the project structure, setup commands, CSS governance, and a white-label theming approach.

Before submission, I would run the install, type-check, and production build commands, inspect the responsive layout, exercise all three KYC states and both filters, and review the final diff for hardcoded theme values. AI accelerated the initial work, but the developer remains responsible for validating correctness, accessibility, maintainability, and compliance with the assessment.
