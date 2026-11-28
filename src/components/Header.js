import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const HeaderContainer = styled.header`
  position: fixed;
  inset: 0 0 auto;
  z-index: 1100;
  padding: 18px 24px;
  background: rgba(${({ theme }) => theme.backgroundRGB}, 0.9);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid ${({ theme }) => theme.border};
`;
const Content = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;
const Brand = styled(Link)`
  color: ${({ theme }) => theme.textPrimary};
  text-decoration: none;
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: -1px;
  span { color: ${({ theme }) => theme.accent}; }
`;
const Navigation = styled.nav`
  display: flex;
  gap: 8px;
  @media (max-width: 640px) {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    padding: 12px 24px 20px;
    background: ${({ theme }) => theme.headerPrimary};
    border-bottom: 1px solid ${({ theme }) => theme.border};
  }
`;
const NavigationLink = styled(NavLink)`
  color: ${({ theme }) => theme.textSecondary};
  padding: 8px 16px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 0.9rem;
  transition: background 180ms, color 180ms;
  &:hover { color: ${({ theme }) => theme.textPrimary}; }
  &.active {
    color: ${({ theme }) => theme.accentLight};
    background: rgba(${({ theme }) => theme.accentRGB}, 0.12);
  }
`;
const MenuButton = styled.button`
  display: none;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 6px;
  color: ${({ theme }) => theme.textPrimary};
  padding: 10px;
  cursor: pointer;
  @media (max-width: 640px) { display: flex; }
`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const [menuPath, setMenuPath] = useState(location.pathname);
  const open = menuOpen && menuPath === location.pathname;
  const toggleMenu = () => {
    setMenuPath(location.pathname);
    setMenuOpen(!open);
  };
  return (
    <HeaderContainer onKeyDown={(event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    }}>
      <Content>
        <Brand to="/" aria-label="Yahav Gal home" onClick={() => setMenuOpen(false)}>YG<span>.</span></Brand>
        <MenuButton type="button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={toggleMenu}>
          {open ? <FaTimes /> : <FaBars />}
        </MenuButton>
        <Navigation id="main-navigation" aria-label="Main navigation" $open={open}>
          {[['/', 'Home'], ['/about', 'About'], ['/projects', 'Projects'], ['/contact', 'Contact']].map(([path, label]) => (
            <NavigationLink key={path} to={path} end={path === '/'} onClick={() => setMenuOpen(false)}>{label}</NavigationLink>
          ))}
        </Navigation>
      </Content>
    </HeaderContainer>
  );
}
