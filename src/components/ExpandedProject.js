import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion, useIsPresent } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import ProjectCover from './ProjectCover';
import ScreenGallery from './ScreenGallery';
import { Rows, Section, SectionBody, SectionTitle } from './Section';
import { ButtonAnchor } from './Button';
import { disciplineColor } from '../themes';
import { ease, rise, spring, stagger } from '../motion';

/* Styled Components */
const Dialog = styled(motion.div)`
  --accent: ${({ $discipline }) => disciplineColor[$discipline]};
  position: fixed;
  inset: 0;
  z-index: ${({ theme }) => theme.z.overlay};
  overflow-y: auto;
  overscroll-behavior: contain;
  background:
    radial-gradient(58% 52% at 88% 0%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 62%),
    ${({ theme }) => theme.color.bg};
  color: ${({ theme }) => theme.color.text};

  &:focus {
    outline: none;
  }
`;

const TopBar = styled.div`
  position: sticky;
  top: 0;
  z-index: 2;
  background: rgba(${({ theme }) => theme.rgb.bg}, 0.8);
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  backdrop-filter: blur(18px) saturate(140%);
  -webkit-backdrop-filter: blur(18px) saturate(140%);
`;

const TopBarInner = styled.div`
  max-width: calc(1040px + 2 * ${({ theme }) => theme.layout.gutter});
  height: 64px;
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  padding: 0 16px 0 12px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.pill};
  background: transparent;
  color: ${({ theme }) => theme.color.text};
  font-size: 0.88rem;
  cursor: pointer;
  transition:
    border-color 200ms ease,
    background-color 200ms ease;

  svg {
    transition: transform 300ms ${({ theme }) => theme.ease.out};
  }

  &:hover {
    border-color: rgba(${({ theme }) => theme.rgb.gold}, 0.7);
    background: rgba(${({ theme }) => theme.rgb.text}, 0.05);
  }

  &:hover svg {
    transform: translateX(-3px);
  }
`;

const BarName = styled.p`
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.88rem;
`;

const Sheet = styled(motion.div)`
  max-width: calc(1040px + 2 * ${({ theme }) => theme.layout.gutter});
  margin: 0 auto;
  padding: clamp(28px, 5vw, 56px) ${({ theme }) => theme.layout.gutter} clamp(56px, 8vw, 96px);
`;

const Hero = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  align-items: center;
  gap: clamp(28px, 5vw, 64px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Intro = styled.div`
  @media (max-width: 860px) {
    order: 2;
  }
`;

const Meta = styled(motion.p)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 14px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.86rem;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow: 0 0 12px var(--accent);
`;

const Status = styled.span`
  padding: 3px 10px;
  border: 1px solid ${({ theme }) => theme.color.lineStrong};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme }) => theme.color.text};
  font-size: 0.78rem;
`;

const Name = styled(motion.h1)`
  margin-top: 18px;
  font-size: clamp(2.4rem, 5.4vw, 3.8rem);
  line-height: 1.04;
  letter-spacing: -0.035em;
`;

const Description = styled(motion.p)`
  max-width: 52ch;
  margin-top: 20px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 1.05rem;
  line-height: 1.7;
`;

const Links = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
`;

const CoverBox = styled(motion.div)`
  position: relative;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.bg};
  box-shadow: 0 40px 80px -48px color-mix(in srgb, var(--accent) 70%, transparent);
`;

const Facts = styled(motion.dl)`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin-top: clamp(36px, 6vw, 64px);
  border-top: 1px solid ${({ theme }) => theme.color.line};
  border-bottom: 1px solid ${({ theme }) => theme.color.line};

  div {
    padding: 20px 20px 22px 0;
  }

  div + div {
    padding-left: 20px;
    border-left: 1px solid ${({ theme }) => theme.color.line};
  }

  dt {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 0.8rem;
  }

  dd {
    margin-top: 4px;
    font-size: 0.95rem;
    line-height: 1.45;
  }

  @media (max-width: 860px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));

    div:nth-child(odd) {
      padding-left: 0;
      border-left: 0;
    }

    div:nth-child(n + 3) {
      border-top: 1px solid ${({ theme }) => theme.color.line};
    }
  }
`;

const Swatches = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-top: 22px;
  list-style: none;

  li {
    font-size: 0.86rem;
  }

  i {
    display: block;
    height: 64px;
    margin-bottom: 10px;
    border: 1px solid ${({ theme }) => theme.color.lineStrong};
    border-radius: ${({ theme }) => theme.radius.md};
  }

  code {
    display: block;
    color: ${({ theme }) => theme.color.textFaint};
    font-family: inherit;
    font-size: 0.8rem;
  }

  @media (max-width: 560px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
`;

const NextProject = styled(motion.div)`
  margin-top: clamp(48px, 8vw, 88px);
  padding-top: 28px;
  border-top: 1px solid ${({ theme }) => theme.color.line};
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px 24px;
  color: ${({ theme }) => theme.color.textMuted};
  font-size: 0.9rem;

  a {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    color: ${({ theme }) => theme.color.text};
    font-size: clamp(1.4rem, 3vw, 2rem);
    font-weight: 600;
    letter-spacing: -0.03em;
    text-decoration: none;
  }

  a svg {
    color: var(--accent);
    transition: transform 300ms ${({ theme }) => theme.ease.out};
  }

  a:hover svg {
    transform: translateX(6px);
  }
`;

const dialogMotion = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.3, ease } },
  exit: { opacity: 0, transition: { duration: 0.22, ease } },
};

/* Expanded Project Component */
const ExpandedProject = ({ project, next, onClose }) => {
  const closeRef = useRef(null);
  // False from the moment the case study starts to close. While it fades out
  // it must not catch clicks or be announced, so the page behind is usable at once.
  const isPresent = useIsPresent();
  const { slug, name, kind, status, discipline, description, cover, facts, sections, palette, links } = project;

  // Move focus into the case study when it opens.
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
    }
  };

  return createPortal(
    <Dialog
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-title"
      aria-hidden={isPresent ? undefined : true}
      style={{ pointerEvents: isPresent ? undefined : 'none' }}
      $discipline={discipline}
      variants={dialogMotion}
      initial="hidden"
      animate="show"
      exit="exit"
      layoutScroll
      onKeyDown={handleKeyDown}
    >
      <TopBar>
        <TopBarInner>
          <BackButton type="button" ref={closeRef} onClick={onClose}>
            <FiArrowLeft aria-hidden="true" /> All projects
          </BackButton>
          <BarName aria-hidden="true">{name}</BarName>
        </TopBarInner>
      </TopBar>

      <Sheet variants={stagger(0.07, 0.12)} initial="hidden" animate="show">
        <Hero>
          <Intro>
            <Meta variants={rise}>
              <Dot aria-hidden="true" />
              {kind}
              <Status>{status}</Status>
            </Meta>
            <Name id="project-title" variants={rise}>
              {name}
            </Name>
            <Description variants={rise}>{description}</Description>
            {links.length > 0 && (
              <Links variants={rise}>
                {links.map(({ label, href }, index) => (
                  <ButtonAnchor
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    $variant={index === 0 ? 'primary' : 'secondary'}
                  >
                    {label} <FiArrowUpRight aria-hidden="true" />
                  </ButtonAnchor>
                ))}
              </Links>
            )}
          </Intro>
          <CoverBox layoutId={`cover-${slug}`} transition={spring}>
            <ProjectCover name={cover} eager />
          </CoverBox>
        </Hero>

        <Facts variants={rise}>
          {facts.map(({ label, value }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </Facts>

        {sections.map((section) => (
          <Section key={section.id} variants={rise} $wide={section.wide} aria-labelledby={`section-${section.id}`}>
            <SectionTitle id={`section-${section.id}`}>{section.title}</SectionTitle>
            <SectionBody>
              {section.body?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.list && (
                <Rows>
                  {section.list.map((point) => (
                    <li key={point.title}>
                      <h3>{point.title}</h3>
                      <p>{point.text}</p>
                    </li>
                  ))}
                </Rows>
              )}
              {section.screens && <ScreenGallery screens={section.screens} project={name} />}
            </SectionBody>
          </Section>
        ))}

        {palette && (
          <Section variants={rise} aria-labelledby="section-palette">
            <SectionTitle id="section-palette">{palette.title}</SectionTitle>
            <SectionBody>
              <p>{palette.note}</p>
              <Swatches>
                {palette.swatches.map((swatch) => (
                  <li key={swatch.hex}>
                    <i style={{ background: swatch.hex }} aria-hidden="true" />
                    {swatch.name}
                    <code>{swatch.hex}</code>
                  </li>
                ))}
              </Swatches>
            </SectionBody>
          </Section>
        )}

        {next && (
          <NextProject variants={rise}>
            <span>Next project</span>
            <Link to={`/projects/${next.slug}`} state={{ fromGrid: true }} replace>
              {next.name} <FiArrowRight aria-hidden="true" />
            </Link>
          </NextProject>
        )}
      </Sheet>
    </Dialog>,
    document.body,
  );
};

export default ExpandedProject;
