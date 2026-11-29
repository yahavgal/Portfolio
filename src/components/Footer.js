import React from 'react';
import styled from 'styled-components';
import { FiDownload, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { site } from '../content/site';

const Bar = styled.footer`
  border-top: 1px solid ${({ theme }) => theme.color.line};
`;

const Inner = styled.div`
  max-width: calc(${({ theme }) => theme.layout.max} + 2 * ${({ theme }) => theme.layout.gutter});
  margin: 0 auto;
  padding: 22px ${({ theme }) => theme.layout.gutter};
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 14px 24px;
  color: ${({ theme }) => theme.color.textFaint};
  font-size: 0.82rem;

  a {
    color: ${({ theme }) => theme.color.textMuted};
    text-decoration: none;
    transition: color 200ms ease;
  }

  a:hover {
    color: ${({ theme }) => theme.color.text};
  }

  /* A link inside a sentence is underlined, so it is not told apart by color alone. */
  p a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`;

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 22px;
  list-style: none;

  a {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  svg {
    font-size: 1rem;
  }
`;

export default function Footer() {
  return (
    <Bar>
      <Inner>
        <p>
          © {new Date().getFullYear()} {site.name}. Built with React.{' '}
          <a href={site.links.source} target="_blank" rel="noopener noreferrer">
            View the source
          </a>
          .
        </p>
        <Links aria-label="Elsewhere">
          <li>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>
              <FiMail aria-hidden="true" /> Email
            </a>
          </li>
          <li>
            <a href={site.resume} download={site.resumeFileName}>
              <FiDownload aria-hidden="true" /> CV
            </a>
          </li>
        </Links>
      </Inner>
    </Bar>
  );
}
