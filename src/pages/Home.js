import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { ButtonLink } from '../components/Button';
import PhoneFrame from '../components/PhoneFrame';
import SynapseCover from '../components/SynapseCover';
import usePageTitle from '../hooks/usePageTitle';
import { site } from '../content/site';
import { ease, reveal, rise, stagger } from '../motion';

/* Styled Components */
const Hero = styled.main`
  flex: 1;
  width: 100%;
  max-width: calc(${({ theme }) => theme.layout.max} + 2 * ${({ theme }) => theme.layout.gutter});
  margin: 0 auto;
  padding: calc(${({ theme }) => theme.layout.headerHeight} + clamp(24px, 5vw, 48px))
    ${({ theme }) => theme.layout.gutter} clamp(40px, 6vw, 72px);
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  align-items: center;
  gap: clamp(32px, 5vw, 72px);

  &:focus {
    outline: none;
  }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    align-content: start;
  }
`;

const ping = keyframes`
  0%        { transform: scale(1); opacity: 0.7; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
`;

const Availability = styled(motion.p)`
  display: inline-flex;
  align-items: center;
  gap: 12px;
  padding: 6px 14px 6px 12px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.84rem;

  i {
    position: relative;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme }) => theme.color.gold};
  }

  i::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: inherit;
    animation: ${ping} 2.4s ${({ theme }) => theme.ease.out} infinite;
  }
`;

const Title = styled.h1`
  margin-top: 26px;
  font-size: clamp(3.1rem, 7.4vw, 5.9rem);
  font-weight: 600;
  line-height: 0.98;
  letter-spacing: -0.045em;
`;

// Clips a line of the title so it can slide up from behind its own baseline.
const Mask = styled.span`
  display: block;
  overflow: hidden;
  padding-bottom: 0.16em;
  margin-bottom: -0.16em;

  > span {
    display: block;
  }
`;

const Intro = styled(motion.p)`
  max-width: 50ch;
  margin-top: 28px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: clamp(1.02rem, 1.5vw, 1.15rem);
  line-height: 1.7;

  strong {
    color: ${({ theme }) => theme.color.text};
    font-weight: 500;
  }
`;

const Actions = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 34px;
`;

/* The two pieces of work shown beside the headline */
const Showcase = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;

  @media (max-width: 900px) {
    max-width: 560px;
  }
`;

// Each piece sits in a slot that handles its entrance; the link inside it
// handles the pointer parallax, so the two animations never fight over `y`.
const TileSlot = styled(motion.div)`
  grid-column: 1 / 9;
  grid-row: 1;
  margin-bottom: 30%;
`;

const PhoneSlot = styled(motion.div)`
  position: relative;
  grid-column: 9 / 13;
  grid-row: 1;
  z-index: 1;
  margin-left: -20%;
`;

const SynapseTile = styled(motion.div)`
  position: relative;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};
  overflow: hidden;
  box-shadow: 0 40px 80px -50px rgba(${({ theme }) => theme.rgb.gold}, 0.5);
  transition: border-color 300ms ease;

  &:hover,
  &:focus-within {
    border-color: rgba(${({ theme }) => theme.rgb.gold}, 0.55);
  }
`;

const TileArt = styled.div`
  aspect-ratio: 16 / 10;
`;

const TileCaption = styled.p`
  padding: 15px 16% 17px 20px;
  border-top: 1px solid ${({ theme }) => theme.color.line};
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.84rem;

  svg {
    color: ${({ theme }) => theme.color.gold};
    transition: transform 300ms ${({ theme }) => theme.ease.out};
  }

  ${SynapseTile}:hover & svg {
    transform: translate(3px, -3px);
  }
`;

// The link covers the whole tile, so the tile is one large target.
const TileLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.color.text};
  font-size: 1.05rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline: none;
  }

  &:focus-visible::after {
    outline: 2px solid ${({ theme }) => theme.color.gold};
    outline-offset: -4px;
    border-radius: ${({ theme }) => theme.radius.lg};
  }
`;

const ShrinePhone = styled(motion.create(Link))`
  display: block;
  color: ${({ theme }) => theme.color.text};
  text-decoration: none;
`;

const PhoneCaption = styled.span`
  position: absolute;
  right: calc(100% + 18px);
  bottom: 3%;
  width: max-content;
  max-width: 190px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.84rem;
  line-height: 1.4;
  text-align: right;

  strong {
    display: block;
    color: ${({ theme }) => theme.color.text};
    font-size: 1.05rem;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
`;

/* Home Component */
const Home = () => {
  usePageTitle();
  const reduceMotion = useReducedMotion();

  // Pointer position over the hero, from -1 to 1, drives a slight parallax.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
  const tileX = useTransform(smoothX, (value) => value * -8);
  const tileY = useTransform(smoothY, (value) => value * -6);
  const phoneX = useTransform(smoothX, (value) => value * 14);
  const phoneY = useTransform(smoothY, (value) => value * 10);

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1);
    pointerY.set(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <Hero id="main" tabIndex={-1} onPointerMove={handlePointerMove} onPointerLeave={handlePointerLeave}>
      <motion.div variants={stagger(0.09, 0.05)} initial="hidden" animate="show">
        <Availability variants={rise}>
          <i aria-hidden="true" />
          {site.availability}
        </Availability>
        <Title>
          <Mask>
            <motion.span variants={reveal}>Code meets</motion.span>
          </Mask>{' '}
          <Mask>
            <motion.span variants={reveal}>intuition.</motion.span>
          </Mask>
        </Title>
        <Intro variants={rise}>
          I’m Yahav, a <strong>designer who codes</strong>. I designed and built a mobile app on my own, from Figma to a
          working React Native product with its own design system.
        </Intro>
        <Actions variants={rise}>
          <ButtonLink to="/projects">See my work</ButtonLink>
          <ButtonLink to="/contact" $variant="secondary">
            Get in touch
          </ButtonLink>
        </Actions>
      </motion.div>

      <Showcase>
        <TileSlot
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          <SynapseTile style={{ x: tileX, y: tileY }}>
            <TileArt>
              <SynapseCover />
            </TileArt>
            <TileCaption>
              <TileLink to="/projects/synapse" aria-label="Synapse: open the case study">
                Synapse <FiArrowUpRight aria-hidden="true" />
              </TileLink>
              In development
            </TileCaption>
          </SynapseTile>
        </TileSlot>

        <PhoneSlot
          initial={{ opacity: 0, y: 64 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5, ease }}
        >
          <ShrinePhone
            to="/projects/shrine"
            aria-label="Shrine, design concept: open the case study"
            style={{ x: phoneX, y: phoneY, rotate: 3 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            whileFocus={{ rotate: 0, scale: 1.03 }}
            transition={{ duration: 0.5, ease }}
          >
            <PhoneFrame src="/projects/shrine/home.webp" alt="" loading="eager" />
          </ShrinePhone>
          <PhoneCaption aria-hidden="true">
            <strong>Shrine</strong>
            Mindfulness app concept
          </PhoneCaption>
        </PhoneSlot>
      </Showcase>
    </Hero>
  );
};

export default Home;
