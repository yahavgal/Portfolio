# Contact form

The React form posts JSON to `/api/contact` on the same origin. Vercel runs
`api/contact.js`; local development proxies the same request to the Express
server on port 5000. Both entry points use `server/contact.js`.

## Production

Configure these **server-side** environment variables in the existing Vercel
project, then redeploy:

- `EMAIL`: the Gmail account used to send mail and receive contact requests.
- `PASSWORD`: that account's Google app password.
- `CONTACT_TO` (optional): a different recipient inbox.

Do not prefix credentials with `REACT_APP_`; that would expose them in browser
JavaScript. The old `REACT_APP_API_URL` variable is no longer used. Messages use
the authenticated Gmail account as `From` and the visitor as `Reply-To`.

`vercel.json` leaves `/api/*` alone and sends every other address that is not
a file to the React application, so direct visits to pages such as `/about` or
`/projects/shrine` work, and unknown addresses reach the site's not-found page.

## Local development

1. Run `npm install` at the repository root and `npm install --prefix contact-backend`.
2. Copy `contact-backend/.env.example` to `contact-backend/.env` and set the mail
   account and app password. Never commit that file.
3. Run `npm run start:contact` in one terminal and `npm start` in another.

The standalone server also accepts `/send` for compatibility with existing
clients. `FRONTEND_URL` can contain comma-separated additional allowed origins.
`PORT` changes the standalone port; update the root `proxy` setting if needed.

## Verification

- `npm run test:contact` tests the API with a fake mail transport. No mail is sent.
- `npm test -- --watchAll=false --runInBand` covers the form's success, error,
  retry, and duplicate-submit behavior with mocked requests.
- `npm run build` checks the production frontend bundle.

The API rejects malformed and oversized inputs, uses a hidden honeypot field,
and never returns SMTP diagnostics to visitors. Missing mail configuration
returns an unavailable response; the form keeps the message and offers LinkedIn
as another way to get in touch.
