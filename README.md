# Find Employee

A React job portal with a public job search and separate applicant and employer dashboards.

[Open the job search](https://findemployee.vercel.app/search-job)

## Run locally

Use Node.js 22 and npm.

    npm ci
    npm run dev

To test the production build locally, run `npm run build` followed by `npm run preview`.

## Try the public search

From the home page, enter a job title, company, or skill and press Enter. The search page filters the listings returned by the job service. Copy its URL to share the query, or clear the field and submit to see all available listings. Searching does not require an account.

Listings come from the backend configured in `src/Components/BackendDomainContext.jsx`. The frontend can be built independently. Live listings, sign-in, and job applications require the backend service.
