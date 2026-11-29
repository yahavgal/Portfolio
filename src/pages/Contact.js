import React, { useRef, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import { Button } from '../components/Button';
import HeadlineContainer from '../components/HeadlineContainer';
import PageLayout from '../components/PageLayout';
import usePageTitle from '../hooks/usePageTitle';
import { site } from '../content/site';
import { ease, rise, stagger } from '../motion';

const ContactContent = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: start;
  gap: clamp(32px, 6vw, 80px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Channels = styled(motion.ul)`
  list-style: none;
  border-top: 1px solid ${({ theme }) => theme.color.line};

  a {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px 2px;
    border-bottom: 1px solid ${({ theme }) => theme.color.line};
    color: ${({ theme }) => theme.color.text};
    text-decoration: none;
    transition:
      padding-left 300ms ${({ theme }) => theme.ease.out},
      color 200ms ease;
  }

  a > svg:first-child {
    color: ${({ theme }) => theme.color.gold};
    font-size: 1.1rem;
  }

  a > span {
    flex: 1;
  }

  a > small {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 0.82rem;
  }

  a > svg:last-child {
    color: ${({ theme }) => theme.color.textFaint};
    transition:
      transform 300ms ${({ theme }) => theme.ease.out},
      color 200ms ease;
  }

  a:hover {
    padding-left: 10px;
  }

  a:hover > svg:last-child {
    color: ${({ theme }) => theme.color.text};
    transform: translate(2px, -2px);
  }
`;

const Panel = styled(motion.div)`
  position: relative;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};
  box-shadow: 0 40px 80px -56px rgba(${({ theme }) => theme.rgb.mind}, 0.55);
`;

const Form = styled(motion.form)`
  display: grid;
  gap: 20px;
  padding: clamp(22px, 3.4vw, 34px);
`;

const Field = styled.div`
  display: grid;
  gap: 8px;

  label {
    font-size: 0.88rem;
    font-weight: 500;
  }

  input,
  textarea {
    width: 100%;
    padding: 13px 15px;
    border: 1px solid ${({ theme }) => theme.color.fieldLine};
    border-radius: ${({ theme }) => theme.radius.sm};
    background: ${({ theme }) => theme.color.bg};
    color: ${({ theme }) => theme.color.text};
    font-size: 0.98rem;
    line-height: 1.5;
    transition:
      border-color 200ms ease,
      box-shadow 200ms ease;
  }

  input::placeholder,
  textarea::placeholder {
    color: ${({ theme }) => theme.color.textFaint};
  }

  input:hover,
  textarea:hover {
    border-color: ${({ theme }) => theme.color.textFaint};
  }

  input:focus,
  textarea:focus {
    outline: none;
    border-color: ${({ theme }) => theme.color.gold};
    box-shadow: 0 0 0 4px rgba(${({ theme }) => theme.rgb.gold}, 0.16);
  }

  input:disabled,
  textarea:disabled {
    opacity: 0.6;
  }

  textarea {
    min-height: 156px;
    resize: vertical;
  }
`;

// Hidden from people, tempting to bots: the server discards anything that fills it.
const Honeypot = styled.div`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
`;

const SubmitButton = styled(Button)`
  width: 100%;
`;

const Status = styled.p`
  padding: 12px 14px;
  border-left: 2px solid ${({ theme }) => theme.color.body};
  border-radius: 0 ${({ theme }) => theme.radius.sm} ${({ theme }) => theme.radius.sm} 0;
  background: rgba(${({ theme }) => theme.rgb.body}, 0.08);
  font-size: 0.92rem;
  line-height: 1.6;
`;

const Success = styled(motion.div)`
  display: grid;
  justify-items: start;
  gap: 14px;
  padding: clamp(28px, 4vw, 44px) clamp(22px, 3.4vw, 34px);

  h2 {
    font-size: 1.6rem;
    letter-spacing: -0.03em;
  }

  p {
    max-width: 40ch;
    margin-bottom: 14px;
    color: ${({ theme }) => theme.color.textMuted};
    line-height: 1.7;
  }
`;

const Seal = styled.div`
  position: relative;
  width: 64px;
  height: 64px;

  svg {
    position: relative;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
`;

// Small sparks that fly out from the tick when a message is sent.
const Spark = styled(motion.i)`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
`;

const sparks = Array.from({ length: 12 }, (_, index) => {
  const angle = (index / 12) * Math.PI * 2;
  const distance = index % 2 === 0 ? 58 : 44;
  return { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance, index };
});

const SentSeal = () => {
  const { color } = useTheme();
  const palette = [color.body, color.mind, color.gold];

  return (
    <Seal aria-hidden="true">
      {sparks.map(({ x, y, index }) => (
        <Spark
          key={index}
          $color={palette[index % palette.length]}
          initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
          animate={{ x, y, opacity: [0, 1, 0], scale: [0.4, 1, 0.6] }}
          transition={{ duration: 0.9, delay: 0.42, ease }}
        />
      ))}
      <svg viewBox="0 0 64 64" fill="none">
        <motion.circle
          cx="32"
          cy="32"
          r="29"
          stroke={color.gold}
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease }}
        />
        <motion.path
          d="M20 33.5 28.5 42 44.5 24.5"
          stroke={color.gold}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.38, ease }}
        />
      </svg>
    </Seal>
  );
};

const channels = [
  { icon: FiMail, label: 'Email', detail: site.email, href: `mailto:${site.email}` },
  { icon: FiLinkedin, label: 'LinkedIn', href: site.links.linkedin, external: true },
  { icon: FiGithub, label: 'GitHub', href: site.links.github, external: true },
  { icon: FiDownload, label: 'Download my CV', href: site.resume, download: site.resumeFileName },
];

const emptyForm = { name: '', email: '', message: '', website: '' };

const swap = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.18, ease } },
};

export default function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const sending = useRef(false);

  usePageTitle('Contact');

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
      setError(
        failure.name === 'AbortError'
          ? 'The request took too long. Please try again or reach out on LinkedIn.'
          : 'Unable to send your message. ' +
              (failure.message === 'Failed to fetch'
                ? 'Check your connection and try again, or reach out on LinkedIn.'
                : failure.message),
      );
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  };

  const isSending = status === 'sending';

  return (
    <PageLayout>
      <ContactContent>
        <div>
          <HeadlineContainer
            title="Let’s talk."
            tagline="Hiring, or curious about my work? Send a message and I’ll get back to you."
          />
          <Channels variants={stagger(0.06, 0.3)} initial="hidden" animate="show" aria-label="Other ways to reach me">
            {channels.map(({ icon: Icon, label, detail, href, external, download }) => (
              <motion.li key={label} variants={rise}>
                <a
                  href={href}
                  download={download}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                >
                  <Icon aria-hidden="true" />
                  <span>{label}</span>
                  {detail && <small>{detail}</small>}
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </motion.li>
            ))}
          </Channels>
        </div>

        <Panel initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2, ease }}>
          <AnimatePresence mode="wait" initial={false}>
            {status === 'success' ? (
              <Success key="success" role="status" variants={swap} initial="initial" animate="animate" exit="exit">
                <SentSeal />
                <h2>Message sent.</h2>
                <p>Thanks for reaching out. Your message is on its way to my inbox.</p>
                <Button type="button" $variant="secondary" onClick={() => setStatus('idle')}>
                  Send another message
                </Button>
              </Success>
            ) : (
              <Form
                key="form"
                onSubmit={handleSubmit}
                aria-label="Contact Yahav"
                aria-busy={isSending}
                variants={swap}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <Field>
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={100}
                    required
                    disabled={isSending}
                  />
                </Field>
                <Field>
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                    disabled={isSending}
                  />
                </Field>
                <Field>
                  <label htmlFor="contact-message">Your message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="The role, the team, or anything you’d like to ask."
                    value={formData.message}
                    onChange={handleChange}
                    maxLength={5000}
                    required
                    disabled={isSending}
                  />
                </Field>
                <Honeypot aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </Honeypot>
                {error && <Status role="alert">{error}</Status>}
                <SubmitButton type="submit" disabled={isSending}>
                  {isSending ? 'Sending…' : 'Send message'} <FiSend aria-hidden="true" />
                </SubmitButton>
              </Form>
            )}
          </AnimatePresence>
        </Panel>
      </ContactContent>
    </PageLayout>
  );
}
