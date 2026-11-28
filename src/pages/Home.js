import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaArrowUp } from 'react-icons/fa';

const Hero = styled.main`
  min-height: 100svh;
  padding: 150px 24px 54px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 84% 28%, rgba(${({ theme }) => theme.accentRGB}, 0.09), transparent 45%),
    radial-gradient(ellipse at 10% 96%, rgba(233, 184, 95, 0.045), transparent 40%);
  @media (max-width: 640px) { padding: 128px 24px 40px; }
`;
const Content = styled.div`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
`;
const Eyebrow = styled.p`
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0 0 28px;
  color: ${({ theme }) => theme.gold};
  text-transform: uppercase;
  letter-spacing: 0.18em;
  font-size: 0.75rem;
  font-weight: 600;
  &::before { content: ''; width: 28px; height: 2px; background: ${({ theme }) => theme.accent}; }
`;
const Title = styled.h1`
  font-size: clamp(3.3rem, 7.6vw, 6.5rem);
  font-weight: 600;
  line-height: 1.08;
  letter-spacing: -0.06em;
  margin: 0 0 28px;
  span { color: ${({ theme }) => theme.accent}; }
`;
const Description = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  max-width: 540px;
  font-size: clamp(1rem, 2vw, 1.15rem);
  line-height: 1.8;
  margin: 0;
  strong { color: ${({ theme }) => theme.textPrimary}; font-weight: 500; }
`;
const Actions = styled.div`
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin: 34px 0 60px;
`;
const Action = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px solid ${({ theme, $secondary }) => $secondary ? theme.border : theme.accent};
  border-radius: 6px;
  background: ${({ theme, $secondary }) => $secondary ? theme.headerPrimary : theme.accent};
  color: ${({ theme, $secondary }) => $secondary ? theme.textPrimary : theme.onAccent};
  padding: 14px 22px;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  transition: transform 180ms, border-color 180ms;
  &:hover { transform: translateY(-2px); border-color: ${({ theme }) => theme.gold}; }
`;
const Featured = styled(Link)`
  border-top: 1px solid ${({ theme }) => theme.border};
  padding-top: 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  color: ${({ theme }) => theme.textPrimary};
  text-decoration: none;
  max-width: 780px;
  small { display: block; color: ${({ theme }) => theme.gold}; letter-spacing: 0.12em; text-transform: uppercase; font-size: 0.65rem; margin-bottom: 8px; }
  strong { font-weight: 500; font-size: 1.2rem; }
  p { color: ${({ theme }) => theme.textSecondary}; margin: 6px 0 0; font-size: 0.85rem; line-height: 1.6; }
  svg { color: ${({ theme }) => theme.accent}; transform: rotate(45deg); flex-shrink: 0; }
  &:hover strong { color: ${({ theme }) => theme.accentLight}; }
`;

export default function Home() {
  return (
    <Hero>
      <Content>
        <Eyebrow>Yahav Gal / Developer & Designer</Eyebrow>
        <Title>Code meets<br /><span>intuition.</span></Title>
        <Description><strong>Full-stack developer & product designer.</strong><br />I turn ideas into thoughtful digital experiences, from the first sketch to the final interaction.</Description>
        <Actions>
          <Action to="/projects">View my work <FaArrowRight aria-hidden="true" /></Action>
          <Action to="/contact" $secondary>Get in touch</Action>
        </Actions>
        <Featured to="/projects" aria-label="Explore Synapse in my projects">
          <div>
            <small>Featured project</small>
            <strong>Synapse</strong>
            <p>Fitness and mindfulness, brought together.</p>
          </div>
          <FaArrowUp size={22} aria-hidden="true" />
        </Featured>
      </Content>
    </Hero>
  );
}
