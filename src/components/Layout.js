import React, { useCallback } from 'react';
import styled from 'styled-components';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import PageTransition from './PageTransition';
import Home from '../pages/Home';
import About from '../pages/About';
import Projects from '../pages/Projects';
import Contact from '../pages/Contact';
import NotFound from '../pages/NotFound';
import Header from './Header';
import Footer from './Footer';
import { navigation } from '../content/site';

/* Styled Components */
const Shell = styled.div`
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
`;

// Two soft glows fixed behind every page: Body red above, Solar Gold below.
const Backdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  background:
    radial-gradient(58% 52% at 88% 8%, rgba(${({ theme }) => theme.rgb.body}, 0.11), transparent 62%),
    radial-gradient(46% 44% at 4% 100%, rgba(${({ theme }) => theme.rgb.gold}, 0.07), transparent 62%);
`;

const SkipLink = styled.a`
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: ${({ theme }) => theme.z.header + 1};
  padding: 10px 16px;
  border-radius: ${({ theme }) => theme.radius.sm};
  background: ${({ theme }) => theme.color.gold};
  color: ${({ theme }) => theme.color.onAccent};
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  transform: translateY(-200%);

  &:focus {
    transform: none;
  }
`;

const VisuallyHidden = styled.p`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`;

/* Layout Component */
const Layout = () => {
  const location = useLocation();
  // Pages are keyed by their first path segment, so opening a project
  // (/projects/shrine) does not replay the page transition.
  const section = `/${location.pathname.split('/')[1]}`;
  const current = navigation.find(({ to }) => to === section);

  // After a page change, hand keyboard and screen-reader focus to the new page.
  const focusPage = useCallback(() => {
    requestAnimationFrame(() => {
      document.getElementById('main')?.focus({ preventScroll: true });
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Shell>
        <Backdrop aria-hidden="true" />
        <SkipLink href="#main">Skip to content</SkipLink>
        <Header />
        <AnimatePresence mode="wait" onExitComplete={focusPage}>
          <Routes location={location} key={section}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/projects/:slug?" element={<PageTransition><Projects /></PageTransition>} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
          </Routes>
        </AnimatePresence>
        <Footer />
        <VisuallyHidden aria-live="polite" aria-atomic="true">
          {current ? `${current.label} page` : 'Page not found'}
        </VisuallyHidden>
      </Shell>
    </MotionConfig>
  );
};

export default Layout;
