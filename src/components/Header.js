import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FiDownload, FiMenu, FiX } from 'react-icons/fi';
import { navigation, site } from '../content/site';
import useScrolled from '../hooks/useScrolled';
import { ease, spring } from '../motion';

const Bar = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: ${({ theme }) => theme.z.header};
  height: ${({ theme }) => theme.layout.headerHeight};
  border-bottom: 1px solid transparent;
  transition:
    background-color 300ms ease,
    border-color 300ms ease,
    backdrop-filter 300ms ease;

  &[data-solid='true'] {
    background: rgba(${({ theme }) => theme.rgb.bg}, 0.78);
    border-bottom-color: ${({ theme }) => theme.color.line};
    backdrop-filter: blur(18px) saturate(140%);
    -webkit-backdrop-filter: blur(18px) saturate(140%);
  }
`;

const Inner = styled.div`
  height: 100%;
  max-width: calc(${({ theme }) => theme.layout.max} + 2 * ${({ theme }) => theme.layout.gutter});
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const Brand = styled(Link)`
  color: ${({ theme }) => theme.color.text};
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.04em;
  text-decoration: none;

  span {
    color: ${({ theme }) => theme.color.body};
  }
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 4px;

  @media (max-width: 760px) {
    display: none;
  }
`;

const NavItem = styled(NavLink)`
  position: relative;
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.9rem;
  text-decoration: none;
  transition: color 200ms ease;

  &:hover,
  &.active {
    color: ${({ theme }) => theme.color.text};
  }

  span {
    position: relative;
  }
`;

// The pill behind the current page. Framer Motion slides it between links.
const ActivePill = styled(motion.i)`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: rgba(${({ theme }) => theme.rgb.text}, 0.07);
  box-shadow: inset 0 0 0 1px rgba(${({ theme }) => theme.rgb.text}, 0.08);
`;

const CvLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-left: 12px;
  padding: 8px 14px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.text};
  font-size: 0.9rem;
  text-decoration: none;
  transition:
    border-color 200ms ease,
    background-color 200ms ease;

  &:hover {
    border-color: rgba(${({ theme }) => theme.rgb.gold}, 0.7);
    background: rgba(${({ theme }) => theme.rgb.text}, 0.05);
  }

  svg {
    color: ${({ theme }) => theme.color.gold};
  }
`;

const MenuButton = styled.button`
  display: none;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.sm};
  background: transparent;
  color: ${({ theme }) => theme.color.text};
  font-size: 1.2rem;
  cursor: pointer;

  @media (max-width: 760px) {
    display: inline-flex;
  }
`;

const MobilePanel = styled(motion.nav)`
  position: absolute;
  inset: 100% 0 auto;
  display: none;
  flex-direction: column;
  gap: 2px;
  padding: 12px ${({ theme }) => theme.layout.gutter} 24px;
  background: ${({ theme }) => theme.color.bg};
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.8);

  @media (max-width: 760px) {
    display: flex;
  }
`;

const MobileItem = styled(motion.create(NavLink))`
  padding: 14px 0;
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 1.15rem;
  text-decoration: none;

  &.active {
    color: ${({ theme }) => theme.color.text};
  }
`;

const MobileCv = styled(motion.a)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 16px 0 0;
  color: ${({ theme }) => theme.color.gold};
  font-size: 1rem;
  text-decoration: none;
`;

// A thin pulse that crosses the header each time the page changes.
const Pulse = styled(motion.i)`
  position: absolute;
  inset: auto 0 -1px;
  height: 1px;
  transform-origin: left center;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.color.body},
    ${({ theme }) => theme.color.gold},
    ${({ theme }) => theme.color.mind}
  );
  pointer-events: none;
`;

const panelMotion = {
  hidden: { opacity: 0, y: -8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease, staggerChildren: 0.04, delayChildren: 0.04 } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.18, ease } },
};

const itemMotion = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
};

export default function Header() {
  const { pathname } = useLocation();
  const scrolled = useScrolled();
  const [menuOpen, setMenuOpen] = useState(false);
  const firstRender = useRef(true);
  const section = `/${pathname.split('/')[1]}`;

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <Bar
      data-solid={scrolled || menuOpen}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setMenuOpen(false);
      }}
    >
      <Inner>
        <Brand to="/" aria-label={`YG. ${site.name}, home`}>
          YG<span>.</span>
        </Brand>

        <DesktopNav aria-label="Main">
          {navigation.map(({ to, label }) => (
            <NavItem key={to} to={to} end={to === '/'}>
              {({ isActive }) => (
                <>
                  {isActive && <ActivePill layoutId="nav-active" transition={spring} aria-hidden="true" />}
                  <span>{label}</span>
                </>
              )}
            </NavItem>
          ))}
          <CvLink href={site.resume} download={site.resumeFileName}>
            CV <FiDownload aria-hidden="true" />
          </CvLink>
        </DesktopNav>

        <MenuButton
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
        </MenuButton>
      </Inner>

      <AnimatePresence>
        {menuOpen && (
          <MobilePanel
            id="mobile-navigation"
            aria-label="Main"
            variants={panelMotion}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {navigation.map(({ to, label }) => (
              <MobileItem key={to} to={to} end={to === '/'} variants={itemMotion} onClick={() => setMenuOpen(false)}>
                {label}
              </MobileItem>
            ))}
            <MobileCv href={site.resume} download={site.resumeFileName} variants={itemMotion}>
              <FiDownload aria-hidden="true" /> Download CV
            </MobileCv>
          </MobilePanel>
        )}
      </AnimatePresence>

      {!firstRender.current && (
        <Pulse
          key={section}
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0.9 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ scaleX: { duration: 0.6, ease }, opacity: { duration: 0.5, delay: 0.35 } }}
        />
      )}
    </Bar>
  );
}
