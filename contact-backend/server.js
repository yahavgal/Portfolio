const path = require('node:path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const express = require('express');
const cors = require('cors');
const { createContactHandler } = require('../server/contact');

const app = express();
const allowedOrigins = [
  'http://localhost:3000',
  'http://127.0.0.1:3000',
  'https://portfolio-neon-omega-57.vercel.app',
  ...(process.env.FRONTEND_URL || '').split(',').map((origin) => origin.trim()).filter(Boolean),
];

app.use(cors({ origin: allowedOrigins, methods: ['POST', 'OPTIONS'], allowedHeaders: ['Content-Type'] }));
app.use(express.json({ limit: '24kb' }));
const contact = createContactHandler();
app.all('/api/contact', contact);
app.all('/send', contact);
app.use((error, req, res, next) => {
  if (error.type === 'entity.too.large') {
    return res.status(413).json({ success: false, message: 'Your message is too long.' });
  }
  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({ success: false, message: 'The message could not be read. Please try again.' });
  }
  return res.status(500).json({ success: false, message: 'The contact form is temporarily unavailable.' });
});

if (require.main === module) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Contact API listening on http://localhost:${port}`));
}

module.exports = app;
