import React, { useLayoutEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ease } from '../motion';

const Page = styled(motion.div)`
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
`;

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.42, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease: 'easeIn' } },
};

// Wraps a page so it fades in on arrival and out on leave, and starts at the top.
const PageTransition = ({ children }) => {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <Page initial="initial" animate="animate" exit="exit" variants={pageVariants}>
      {children}
    </Page>
  );
};

export default PageTransition;
