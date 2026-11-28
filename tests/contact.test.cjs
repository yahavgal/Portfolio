const assert = require('node:assert/strict');
const { test } = require('node:test');
const { createContactHandler } = require('../server/contact');

const validBody = { name: '  Alex Example  ', email: ' alex@example.com ', message: ' Hello, I have a project in mind. ', website: '' };
const env = { EMAIL: 'portfolio@example.com', PASSWORD: 'test-only-password' };

function response() {
  return {
    headers: {},
    statusCode: 200,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };
}

async function invoke({ body = validBody, method = 'POST', headers = { 'content-type': 'application/json' }, mailError, environment = env } = {}) {
  const sent = [];
  const transports = [];
  const handler = createContactHandler({
    env: environment,
    createTransport(config) {
      transports.push(config);
      return { async sendMail(mail) { if (mailError) throw mailError; sent.push(mail); } };
    },
  });
  const res = response();
  await handler({ method, headers, body }, res);
  return { res, sent, transports };
}

test('sends trimmed input from the authenticated sender and replies to the visitor', async () => {
  const { res, sent } = await invoke();
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.success, true);
  assert.equal(sent.length, 1);
  assert.deepEqual(sent[0].from, { name: 'Yahav Gal Portfolio', address: env.EMAIL });
  assert.deepEqual(sent[0].replyTo, { name: 'Alex Example', address: 'alex@example.com' });
  assert.equal(sent[0].to, env.EMAIL);
  assert.equal(sent[0].text, 'Name: Alex Example\nEmail: alex@example.com\n\nHello, I have a project in mind.');
  assert.equal(res.headers['Cache-Control'], 'no-store');
});

test('rejects invalid or injected inputs without sending mail', async () => {
  for (const body of [
    null, [], {}, { ...validBody, name: 42 }, { ...validBody, name: ' ' },
    { ...validBody, email: 'not-an-email' }, { ...validBody, email: 'a@example.com\nBcc: other@example.com' },
    { ...validBody, name: 'Alex\r\nBcc: other@example.com' }, { ...validBody, message: 'x'.repeat(5001) },
  ]) {
    const { res, sent } = await invoke({ body });
    assert.equal(res.statusCode, 400);
    assert.equal(res.body.success, false);
    assert.equal(sent.length, 0);
  }
});

test('requires POST and JSON', async () => {
  const get = await invoke({ method: 'GET' });
  assert.equal(get.res.statusCode, 405);
  assert.equal(get.res.headers.Allow, 'POST');
  const text = await invoke({ headers: { 'content-type': 'text/plain' } });
  assert.equal(text.res.statusCode, 415);
  assert.equal(text.sent.length, 0);
});

test('parses JSON text but rejects malformed and oversized bodies', async () => {
  assert.equal((await invoke({ body: JSON.stringify(validBody) })).res.statusCode, 200);
  assert.equal((await invoke({ body: '{broken' })).res.statusCode, 400);
  assert.equal((await invoke({ body: 'x'.repeat(24001) })).res.statusCode, 413);
});

test('honeypot submissions never send email', async () => {
  const { res, sent, transports } = await invoke({ body: { ...validBody, website: 'spam.example' } });
  assert.equal(res.statusCode, 200);
  assert.equal(sent.length, 0);
  assert.equal(transports.length, 0);
});

test('missing configuration returns an honest unavailable response', async () => {
  const { res, sent } = await invoke({ environment: {} });
  assert.equal(res.statusCode, 503);
  assert.equal(res.body.success, false);
  assert.equal(sent.length, 0);
});

test('SMTP failures never expose transport diagnostics or claim success', async () => {
  const { res } = await invoke({ mailError: new Error('secret authentication detail') });
  assert.equal(res.statusCode, 502);
  assert.equal(res.body.success, false);
  assert.doesNotMatch(JSON.stringify(res.body), /secret authentication detail/);
});
