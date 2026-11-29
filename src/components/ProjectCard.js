import React from 'react';
import styled, { css } from 'styled-components';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import ProjectCover from './ProjectCover';
import useSpotlight from '../hooks/useSpotlight';
import { disciplineColor } from '../themes';
import { rise, spring } from '../motion';

const disciplineLabel = {
  design: 'Design',
  code: 'Code',
  both: 'Design and code',
};

const Card = styled(motion.article)`
  --accent: ${({ $discipline }) => disciplineColor[$discipline]};
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};
  overflow: hidden;
  transition:
    transform 420ms ${({ theme }) => theme.ease.out},
    border-color 300ms ease,
    box-shadow 420ms ${({ theme }) => theme.ease.out};

  /* A soft light that follows the pointer across the card. */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 1;
    border-radius: inherit;
    background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 0%), rgba(${({ theme }) => theme.rgb.gold}, 0.1), transparent 62%);
    opacity: 0;
    transition: opacity 400ms ease;
    pointer-events: none;
  }

  &:hover,
  &:focus-within {
    transform: translateY(-4px);
    border-color: color-mix(in srgb, var(--accent) 55%, transparent);
    box-shadow: 0 30px 60px -36px color-mix(in srgb, var(--accent) 60%, transparent);
  }

  &:hover::before {
    opacity: 1;
  }

  ${({ $featured }) =>
    $featured &&
    css`
      @media (min-width: 861px) {
        grid-column: 1 / -1;
        flex-direction: row;
        align-items: stretch;

        ${CoverBox} {
          flex: 0 0 56%;
        }

        ${Body} {
          justify-content: center;
          gap: 16px;
          padding: 44px;
        }

        ${Stack} {
          margin-top: 6px;
        }
      }
    `}
`;

const CoverBox = styled(motion.div)`
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  background: ${({ theme }) => theme.color.bg};
`;

const Body = styled.div`
  position: relative;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 26px 26px 28px;
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.82rem;
`;

const Discipline = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 9px;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
    box-shadow: 0 0 12px var(--accent);
  }
`;

const Status = styled.span`
  padding: 3px 10px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.text};
  font-size: 0.76rem;
`;

const Title = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.1rem);
  letter-spacing: -0.03em;
`;

// The link covers the whole card, so the card is one large target.
const TitleLink = styled(Link)`
  color: ${({ theme }) => theme.color.text};
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    z-index: 2;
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

const Summary = styled.p`
  max-width: 46ch;
  color: ${({ theme }) => theme.color.textMuted};
  line-height: 1.65;
`;

const Stack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: auto;
  padding-top: 8px;
  list-style: none;

  li {
    padding: 4px 11px;
    border-radius: ${({ theme }) => theme.radius.pill};
    background: rgba(${({ theme }) => theme.rgb.text}, 0.06);
    color: ${({ theme }) => theme.color.text};
    font-size: 0.78rem;
  }
`;

const Arrow = styled.span`
  position: absolute;
  top: 16px;
  right: 16px;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(${({ theme }) => theme.rgb.bg}, 0.6);
  color: ${({ theme }) => theme.color.text};
  font-size: 1.1rem;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    transform 420ms ${({ theme }) => theme.ease.out},
    background-color 300ms ease,
    color 300ms ease;

  ${Card}:hover &,
  ${Card}:focus-within & {
    transform: translate(3px, -3px);
    background: var(--accent);
    color: ${({ theme }) => theme.color.onAccent};
  }
`;

const ProjectCard = ({ project, featured = false, eager = false }) => {
  const spotlight = useSpotlight();
  const { slug, name, kind, status, discipline, summary, stack, cover } = project;

  return (
    <Card $discipline={discipline} $featured={featured} variants={rise} data-cover-hover {...spotlight}>
      <CoverBox layoutId={`cover-${slug}`} transition={spring}>
        <ProjectCover name={cover} eager={eager} />
        <Arrow aria-hidden="true">
          <FiArrowUpRight />
        </Arrow>
      </CoverBox>
      <Body>
        <Meta>
          <Discipline>
            {kind}, {disciplineLabel[discipline].toLowerCase()}
          </Discipline>
          <Status>{status}</Status>
        </Meta>
        <Title>
          <TitleLink to={`/projects/${slug}`} state={{ fromGrid: true }} aria-label={`${name}: open the case study`}>
            {name}
          </TitleLink>
        </Title>
        <Summary>{summary}</Summary>
        <Stack aria-label={`${name} tools`}>
          {stack.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </Stack>
      </Body>
    </Card>
  );
};

export default ProjectCard;
