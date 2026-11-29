import styled from 'styled-components';
import { motion } from 'framer-motion';

// A titled block: the title sits in a narrow left column on wide screens and
// above the content on narrow ones. Used on the About page and in case studies.
export const Section = styled(motion.section)`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 16px 40px;
  padding-top: clamp(36px, 5vw, 60px);

  /* A wide section stacks its title above content that uses the full width. */
  ${({ $wide }) => $wide && 'grid-template-columns: 1fr;'}

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

export const SectionTitle = styled.h2`
  font-size: 1.25rem;
  letter-spacing: -0.02em;
`;

export const SectionBody = styled.div`
  min-width: 0;

  > p {
    max-width: 66ch;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 1.02rem;
    line-height: 1.75;
  }

  > p + p {
    margin-top: 14px;
  }
`;

// Rows separated by hairlines: a short label on the left, detail on the right.
export const Rows = styled.ul`
  display: grid;
  list-style: none;

  p + & {
    margin-top: 24px;
  }

  > li {
    display: grid;
    grid-template-columns: minmax(0, 0.42fr) minmax(0, 1fr);
    gap: 4px 28px;
    padding: 16px 0;
    border-top: 1px solid ${({ theme }) => theme.color.line};
  }

  > li:last-child {
    border-bottom: 1px solid ${({ theme }) => theme.color.line};
  }

  h3 {
    font-size: 0.98rem;
    font-weight: 500;
    line-height: 1.5;
  }

  p {
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 0.96rem;
    line-height: 1.65;
  }

  @media (max-width: 560px) {
    > li {
      grid-template-columns: 1fr;
    }
  }
`;
