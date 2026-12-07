# Shoply — React E-Commerce Storefront

Responsive storefront built with React, Vite, React Router, Context API and the Fake Store API.

## Features
- API-driven product listing, loading/error states and retry
- Product details route, category filter, live search and price sorting
- Cart context with add/remove/increase/decrease and calculated totals
- Cart persistence using localStorage and live navbar badge
- Responsive layout and friendly empty-cart / not-found pages

## Tech stack
React functional components and hooks, React Router, Context API, Fetch, plain CSS, Fake Store API.

## Run locally
1. Install Node.js (LTS).
2. Extract ZIP and open this folder in VS Code.
3. In terminal run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL Vite prints (usually http://localhost:5173).

## Build
`npm run build`

## Deployment
Push the repository to GitHub, import it in Vercel or Netlify, and use `npm run build` as the build command and `dist` as output directory.

## Screenshots
Add desktop and mobile screenshots here after running the app.

## AI usage note
AI assistance was used to scaffold and explain the implementation. Review, customize, test and understand each component before submitting.

## Suggested meaningful commit sequence
1. Initialize Vite React project
2. Add React Router
3. Create responsive navbar
4. Add product API service
5. Build product card
6. Build product listing page
7. Add loading and error states
8. Add category filter
9. Add search and sorting
10. Create product detail route
11. Add cart context and persistence
12. Build cart quantity controls and totals
13. Add responsive styling
14. Write README and verify production build

Do not create all commits at once just to satisfy the count; commit meaningful changes as you implement and test them.
