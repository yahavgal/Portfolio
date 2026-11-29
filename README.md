# Yahav Gal — Portfolio

The source of my portfolio site: who I am, what I have built, and how to reach me.

**Live:** [portfolio-neon-omega-57.vercel.app](https://portfolio-neon-omega-57.vercel.app/)

## What is here

- **Home, About, Projects and Contact** pages, with a fade between them.
- **A case study per project** that opens from its card and has its own address
  (`/projects/synapse`, `/projects/shrine`, `/projects/portfolio`).
- **A contact form** that posts to a serverless function, which validates the
  input and sends the message by email.

The palette is Synapse's: warm graphite, Body red, Mind amber and Solar Gold.

## Stack

React 18, React Router, styled-components and Framer Motion. The contact
endpoint is a Vercel serverless function using Nodemailer. Tests use React
Testing Library and Node's built-in test runner.

## Where things live

```
src/
  content/      Everything the site says: projects, profile, links
  themes.js     Design tokens: colors, radii, layout, easing
  motion.js     The shared motion vocabulary
  components/   Header, footer, project card, case study, covers, gallery
  pages/        Home, About, Projects, Contact, NotFound
  hooks/        Page title, scroll state, pointer spotlight
api/            The Vercel function for the contact form
server/         The contact handler shared by Vercel and local development
contact-backend/  A small Express server that runs the handler locally
```

To change what the site says, edit the files in `src/content/`. To update the
CV, replace `public/Yahav Gal - Resume.pdf`.

## Run it locally

Use Node.js 22 or newer.

```sh
npm install
npm install --prefix contact-backend
npm run start:contact
```

In a second terminal:

```sh
npm start
```

The site runs on port 3000 and proxies `/api/contact` to the local server on
port 5000. See [contact setup](docs/contact-setup.md) for the email environment
file, which is never committed.

## Checks

```sh
npm test -- --watchAll=false
npm run test:contact
npm run build
```

The tests use a mocked email transport and never send a message.

## Deployment

The `main` branch deploys to Vercel, which builds the React app and serves
`api/contact.js` as a serverless function. The form needs the server-side
`EMAIL` and `PASSWORD` environment variables. Never put email credentials in
`REACT_APP_` variables: those are shipped to the browser.

If the site moves to another domain, update the absolute URLs in
`public/index.html`, `public/robots.txt` and `public/sitemap.xml`.
