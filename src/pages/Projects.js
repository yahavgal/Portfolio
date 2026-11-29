import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import styled from 'styled-components';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import HeadlineContainer from '../components/HeadlineContainer';
import ExpandedProject from '../components/ExpandedProject';
import PageLayout from '../components/PageLayout';
import ProjectCard from '../components/ProjectCard';
import usePageTitle from '../hooks/usePageTitle';
import { findProject, projects } from '../content/projects';
import { stagger } from '../motion';

/* Styled Components */
const ProjectGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(18px, 2.4vw, 28px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

/* Projects Component */
const Projects = () => {
  const { slug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const project = slug ? findProject(slug) : null;
  const isOpen = Boolean(project);
  // The card that opened the case study, so focus can return to it.
  const openerRef = useRef(null);

  usePageTitle(project ? project.name : 'Projects');

  // An unknown project address falls back to the list.
  useEffect(() => {
    if (slug && !project) navigate('/projects', { replace: true });
  }, [slug, project, navigate]);

  // Remember what opened the case study. This runs before the case study
  // moves focus into itself, so it still sees the card that was clicked.
  useLayoutEffect(() => {
    if (isOpen) openerRef.current = document.activeElement;
  }, [isOpen]);

  // While a case study is open, the page behind it does not scroll or take
  // focus. Closing it hands focus back to the card that opened it.
  useEffect(() => {
    if (!isOpen) return undefined;
    const root = document.getElementById('root');
    const { body, documentElement } = document;
    const previous = { overflow: body.style.overflow, paddingRight: body.style.paddingRight };
    // Hiding the page scrollbar would widen the page and nudge the layout;
    // padding the body by the scrollbar's width keeps everything in place.
    const scrollbarWidth = documentElement.clientWidth ? window.innerWidth - documentElement.clientWidth : 0;
    body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`;
    if (root) root.inert = true;
    return () => {
      body.style.overflow = previous.overflow;
      body.style.paddingRight = previous.paddingRight;
      if (root) root.inert = false;
      openerRef.current?.focus?.({ preventScroll: true });
    };
  }, [isOpen]);

  const closeProject = useCallback(() => {
    // Opened from the list: go back, so the browser history stays tidy.
    if (location.state?.fromGrid) navigate(-1);
    else navigate('/projects', { replace: true });
  }, [location.state, navigate]);

  const next = project ? projects[(projects.indexOf(project) + 1) % projects.length] : null;

  return (
    <PageLayout>
      <HeadlineContainer
        title="Selected work"
        tagline="An app I’m building, an app I designed, and the site you’re on."
      />
      <ProjectGrid variants={stagger(0.09, 0.2)} initial="hidden" animate="show">
        {projects.map((item, index) => (
          <ProjectCard key={item.slug} project={item} featured={index === 0} eager={index === 0} />
        ))}
      </ProjectGrid>
      <AnimatePresence>
        {project && <ExpandedProject key={project.slug} project={project} next={next} onClose={closeProject} />}
      </AnimatePresence>
    </PageLayout>
  );
};

export default Projects;
