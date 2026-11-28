const nodemailer = require('nodemailer');

const EMAIL_PATTERN = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const MAX_BODY_BYTES = 24000;

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please enter your name, email, and message.' };
  }
  const fields = ['name', 'email', 'message'];
  if (fields.some((field) => typeof body[field] !== 'string')) {
    return { error: 'Please enter your name, email, and message.' };
  }
  const name = body.name.trim();
  const email = body.email.trim();
  const message = body.message.trim();
  if (!name || !email || !message) {
    return { error: 'Please enter your name, email, and message.' };
  }
  if (name.length > 100 || /[\r\n]/.test(name)) {
    return { error: 'Please use a name of 100 characters or fewer.' };
  }
  if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (message.length > 5000) {
    return { error: 'Please keep your message to 5,000 characters or fewer.' };
  }
  return { value: { name, email, message } };
}

function createContactHandler({ env = process.env, createTransport = nodemailer.createTransport } = {}) {
  let transporter;
  return async function contactHandler(req, res) {
    res.setHeader('Cache-Control', 'no-store');
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return res.status(405).json({ success: false, message: 'Use POST to send a message.' });
    }
    if (!(req.headers['content-type'] || '').toLowerCase().startsWith('application/json')) {
      return res.status(415).json({ success: false, message: 'Please submit the contact form as JSON.' });
    }

    let body = req.body;
    try {
      if (Buffer.isBuffer(body)) body = body.toString('utf8');
      if (typeof body === 'string') {
        if (Buffer.byteLength(body) > MAX_BODY_BYTES) throw new RangeError('Body too large');
        body = JSON.parse(body);
      }
      if (Buffer.byteLength(JSON.stringify(body) || '') > MAX_BODY_BYTES) throw new RangeError('Body too large');
    } catch (error) {
      return res.status(error instanceof RangeError ? 413 : 400).json({
        success: false,
        message: error instanceof RangeError ? 'Your message is too long.' : 'The message could not be read. Please try again.',
      });
    }

    // Bots often fill every input, including this field that people never see.
    if (body && typeof body.website === 'string' && body.website.trim()) {
      return res.status(200).json({ success: true });
    }
    const submission = validateSubmission(body);
    if (submission.error) {
      return res.status(400).json({ success: false, message: submission.error });
    }
    if (!env.EMAIL || !env.PASSWORD) {
      return res.status(503).json({ success: false, message: 'The contact form is temporarily unavailable. Please reach out on LinkedIn.' });
    }

    try {
      transporter = transporter || createTransport({
        service: 'gmail',
        auth: { user: env.EMAIL, pass: env.PASSWORD },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
      });
      const { name, email, message } = submission.value;
      await transporter.sendMail({
        from: { name: 'Yahav Gal Portfolio', address: env.EMAIL },
        to: env.CONTACT_TO || env.EMAIL,
        replyTo: { name, address: email },
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        disableFileAccess: true,
        disableUrlAccess: true,
      });
      return res.status(200).json({ success: true, message: 'Your message has been sent.' });
    } catch {
      return res.status(502).json({ success: false, message: 'Your message could not be sent. Please try again or reach out on LinkedIn.' });
    }
  };
}

module.exports = { createContactHandler, validateSubmission };
