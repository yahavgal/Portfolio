import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { reveal, rise, stagger } from '../motion';

/* Styled Components */
const HeadlineContainer = styled(motion.div)`
  max-width: 820px;
  margin-bottom: clamp(36px, 6vw, 64px);
`;

const Title = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4.25rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.035em;
  color: ${({ theme }) => theme.color.text};
`;

// Clips the title so it can slide up from behind its own baseline.
const Mask = styled.span`
  display: block;
  overflow: hidden;
  padding-bottom: 0.14em;
  margin-bottom: -0.14em;

  > span {
    display: block;
  }
`;

const Tagline = styled(motion.p)`
  max-width: 58ch;
  margin-top: 20px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: clamp(1.02rem, 1.6vw, 1.2rem);
  line-height: 1.6;
`;

/* Headline Component */
const Headline = ({ title, tagline }) => {
  return (
    <HeadlineContainer variants={stagger(0.1)} initial="hidden" animate="show">
      <Title>
        <Mask>
          <motion.span variants={reveal}>{title}</motion.span>
        </Mask>
      </Title>
      {tagline && <Tagline variants={rise}>{tagline}</Tagline>}
    </HeadlineContainer>
  );
};

export default Headline;
