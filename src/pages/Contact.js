import React, { useRef, useState } from 'react';
import styled from 'styled-components';
import { FaArrowRight, FaCheckCircle, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import PageLayout from '../components/PageLayout';

const ContactContent = styled.div`
  width: min(1080px, 100%);
  margin: 0 auto;
  padding: 48px 28px 80px;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 64px;
  align-items: start;
  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 32px;
    padding: 28px 20px 56px;
  }
`;

const Introduction = styled.div`
  padding-top: 12px;
  color: ${({ theme }) => theme.textPrimary};
  small {
    color: ${({ theme }) => theme.gold};
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.16em;
    text-transform: uppercase;
  }
  h1 { font-size: clamp(2.4rem, 5vw, 4rem); line-height: 1.12; margin: 20px 0 24px; }
  p { color: ${({ theme }) => theme.textSecondary}; line-height: 1.8; max-width: 35ch; }
`;

const LinkedInLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  margin-top: 30px;
  color: ${({ theme }) => theme.textPrimary};
  text-decoration: none;
  font-size: 0.9rem;
  border-bottom: 1px solid ${({ theme }) => theme.accent};
  padding-bottom: 10px;
  &:hover { color: ${({ theme }) => theme.accent}; }
`;

const Form = styled.form`
  display: grid;
  gap: 20px;
  padding: 30px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  background: ${({ theme }) => theme.componentBackground};
  color: ${({ theme }) => theme.textPrimary};
  position: relative;
  @media (max-width: 480px) { padding: 24px 20px; }
`;

const Field = styled.div`
  display: grid;
  gap: 8px;
  label { font-size: 0.85rem; font-weight: 600; }
  input, textarea {
    font: inherit;
    font-size: 0.95rem;
    line-height: 1.6;
    width: 100%;
    padding: 12px 14px;
    background: ${({ theme }) => theme.background};
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 8px;
    color: ${({ theme }) => theme.textPrimary};
    &::placeholder { color: ${({ theme }) => theme.textSecondary}; opacity: 0.8; }
    &:focus { outline: 2px solid ${({ theme }) => theme.accent}; outline-offset: 2px; }
    &:disabled { opacity: 0.7; }
  }
  textarea { min-height: 148px; resize: vertical; }
`;

const Honeypot = styled.div`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;

const SubmitButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 15px 20px;
  border: 0;
  border-radius: 8px;
  background: ${({ theme }) => theme.accent};
  color: ${({ theme }) => theme.onAccent};
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background 180ms ease;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.accentDark};
    color: ${({ theme }) => theme.textPrimary};
  }
  &:disabled { opacity: 0.65; cursor: wait; }
`;

const Status = styled.p`
  color: ${({ theme }) => theme.textPrimary};
  font-size: 0.9rem;
  line-height: 1.6;
  padding: 12px 14px;
  border-left: 2px solid ${({ theme }) => theme.accent};
  background: ${({ theme }) => theme.background};
`;

const Success = styled.div`
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 16px;
  padding: 40px 30px;
  background: ${({ theme }) => theme.componentBackground};
  color: ${({ theme }) => theme.textPrimary};
  svg { color: ${({ theme }) => theme.gold}; font-size: 2rem; }
  h2 { margin: 20px 0 12px; }
  p { color: ${({ theme }) => theme.textSecondary}; line-height: 1.7; margin-bottom: 28px; }
`;

const emptyForm = { name: '', email: '', message: '', website: '' };

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const sending = useRef(false);

  const handleChange = ({ target }) => {
    setFormData((current) => ({ ...current, [target.name]: target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending.current) return;
    const payload = Object.fromEntries(Object.entries(formData).map(([key, value]) => [key, value.trim()]));
    if (!payload.name || !payload.email || !payload.message) {
      setError('Please enter your name, email, and message.');
      return;
    }

    sending.current = true;
    setStatus('sending');
    setError('');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.message || 'Please try again or reach out on LinkedIn.');
      }
      setStatus('success');
      setFormData(emptyForm);
    } catch (failure) {
      setStatus('idle');
      setError(failure.name === 'AbortError'
        ? 'The request took too long. Please try again or reach out on LinkedIn.'
        : 'Unable to send your message. ' + (failure.message === 'Failed to fetch'
          ? 'Check your connection and try again, or reach out on LinkedIn.'
          : failure.message));
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  };

  return (
    <PageLayout>
      <ContactContent>
        <Introduction>
          <small>Start a conversation</small>
          <h1>Let’s build<br />something great.</h1>
          <p>Have a project in mind, a question, or an idea worth exploring? I’d love to hear from you.</p>
          <LinkedInLink href="https://www.linkedin.com/in/yahav-gal-727502203/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin aria-hidden="true" /> Connect on LinkedIn <FaArrowRight aria-hidden="true" />
          </LinkedInLink>
        </Introduction>
        {status === 'success' ? (
          <Success role="status">
            <FaCheckCircle aria-hidden="true" />
            <h2>Message sent.</h2>
            <p>Thanks for reaching out. Your message is on its way to my inbox.</p>
            <SubmitButton type="button" onClick={() => setStatus('idle')}>Send another message</SubmitButton>
          </Success>
        ) : (
          <Form onSubmit={handleSubmit} aria-label="Contact Yahav" aria-busy={status === 'sending'}>
            <Field>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" autoComplete="name" placeholder="What should I call you?" value={formData.name} onChange={handleChange} maxLength={100} required disabled={status === 'sending'} />
            </Field>
            <Field>
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" type="email" name="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} maxLength={254} required disabled={status === 'sending'} />
            </Field>
            <Field>
              <label htmlFor="contact-message">Your message</label>
              <textarea id="contact-message" name="message" placeholder="Tell me what you have in mind…" value={formData.message} onChange={handleChange} maxLength={5000} required disabled={status === 'sending'} />
            </Field>
            <Honeypot aria-hidden="true">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input id="contact-website" name="website" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
            </Honeypot>
            {error && <Status role="alert">{error}</Status>}
            <SubmitButton type="submit" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send message'} <FaPaperPlane aria-hidden="true" />
            </SubmitButton>
          </Form>
        )}
      </ContactContent>
    </PageLayout>
  );
}
