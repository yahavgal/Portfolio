# Yahav Gal — Portfolio

Personal portfolio for my development and product design work, including **Synapse** and **Shrine**.

[View the live portfolio](https://portfolio-neon-omega-57.vercel.app/)

## Design

The site uses Synapse's graphite surfaces, Body red, Mind amber, and Solar Gold accents. Projects include accessible detail dialogs and responsive layouts. Synapse is presented as a mobile product in development; its repository remains private.

## Development

Use Node.js 22 or newer.

```sh
npm install
npm install --prefix contact-backend
npm run start:contact
```

In a separate terminal:

```sh
npm start
```

The frontend runs on port 3000 and proxies `/api/contact` to the local backend on port 5000. See [contact setup](docs/contact-setup.md) for the ignored email environment file.

## Checks

```sh
npm test -- --watchAll=false --runInBand
npm run test:contact
npm run build
```

Tests use mocked email transport and never send messages.

## Deployment

The GitHub `main` branch is connected to the existing Vercel project. Vercel builds the React frontend and deploys `api/contact.js` as a serverless function. The contact form uses the same domain as the website, with server-only `EMAIL` and `PASSWORD` environment variables. Never put email credentials in `REACT_APP_` variables.

Built with React, styled-components, Framer Motion, and Nodemailer. Local API development uses Express.
