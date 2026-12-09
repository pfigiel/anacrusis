import { routes, type VercelConfig } from '@vercel/config/v1'

// CI sets it to the API it deployed alongside, the production one or a pull request's own.
const apiOrigin = process.env.API_ORIGIN

if (apiOrigin === undefined) throw new Error('Set API_ORIGIN to the API this deployment calls')

export const config: VercelConfig = {
  rewrites: [
    // The browser calls the API on the web app's own origin, so the session cookie is first-party,
    // which Safari requires, and the API needs no CORS.
    routes.rewrite('/api/(.*)', `${apiOrigin}/api/$1`),
    routes.rewrite('/(.*)', '/index.html'),
  ],
}
