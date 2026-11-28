import React, { useState } from 'react';
import styled from 'styled-components';
import { FaArrowRight, FaFigma, FaSlideshare, FaQuestionCircle, FaLightbulb, FaMobileAlt, FaPalette } from 'react-icons/fa';
import HeadlineContainer from '../components/HeadlineContainer';
import ExpandedProject from '../components/ExpandedProject';
import PageLayout from '../components/PageLayout';

const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 28px;
  width: min(100%, 1000px);
  padding: 28px 24px 64px;
  @media (max-width: 680px) { grid-template-columns: 1fr; padding: 24px 20px 40px; }
`;

const ProjectCard = styled.article`
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  background: ${({ theme }) => theme.componentBackground};
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 20px;
  transition: border-color 180ms ease, transform 180ms ease;
  &:hover { border-color: ${({ theme }) => theme.accent}; transform: translateY(-3px); }
`;

const ProjectImage = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  background: ${({ theme }) => theme.background};
`;

const CardBody = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  align-items: flex-start;
  padding: 24px;
  gap: 14px;
`;

const ProjectMeta = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
`;

const TitleRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  width: 100%;
  h2 { color: ${({ theme }) => theme.textPrimary}; font-size: 1.75rem; }
  span {
    color: ${({ theme }) => theme.gold};
    border: 1px solid currentColor;
    border-radius: 30px;
    padding: 4px 9px;
    font-size: 0.65rem;
    letter-spacing: 0.03em;
  }
`;

const ProjectDescription = styled.p`
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.95rem;
  line-height: 1.75;
  flex-grow: 1;
`;

const TechStack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  gap: 7px;
  padding: 0;
  margin: 0;
  li {
    color: ${({ theme }) => theme.textPrimary};
    background: ${({ theme }) => theme.background};
    border-radius: 6px;
    padding: 5px 9px;
    font-size: 0.72rem;
  }
`;

const DetailsButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  padding: 15px 0 0;
  margin-top: 6px;
  background: none;
  color: ${({ theme }) => theme.textPrimary};
  border: none;
  border-top: 1px solid ${({ theme }) => theme.border};
  font: inherit;
  font-size: 0.9rem;
  cursor: pointer;
  svg { color: ${({ theme }) => theme.accent}; }
  &:hover { color: ${({ theme }) => theme.accent}; }
  &:focus-visible { outline: 2px solid ${({ theme }) => theme.gold}; outline-offset: 6px; }
`;

const ExternalLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: ${({ theme }) => theme.textSecondary};
  font-size: 0.8rem;
  text-decoration: none;
  &:hover { color: ${({ theme }) => theme.accent}; }
`;

const projectData = [
  {
    name: 'Synapse',
    image: '/synapse-preview.svg',
    status: 'In development',
    category: 'Mobile app · Product design & development',
    techStack: ['React Native', 'Expo', 'TypeScript'],
    shortDescription: 'A connected space for movement and mindfulness. Build routines, follow guided sessions, and make progress at your own pace.',
    description: 'Synapse is a local-first fitness and mindfulness app that brings Body and Mind together. It combines routine planning, guided sessions, and session history in one calm, cohesive experience. The project is currently in development.',
    problem: 'Movement and mindfulness often live in separate apps, making it harder to build a balanced routine and keep track of progress in one place.',
    solution: 'Bring both practices into a shared experience, with clear session guidance, reusable routines, and a consistent visual language that distinguishes Body from Mind.',
    keyFeatures: [
      'Body & Mind: Guided movement, breathing, and mindfulness sessions in one app.',
      'Personal routines: Build repeatable practices around your own goals and schedule.',
      'Session history: Reflect on completed sessions and keep your progress in view.',
      'Local-first experience: Keep core routines and session history available on your device.',
      'Optional connection: Account sync and circles support a more connected practice.',
    ],
    screenshots: ['/synapse-preview.svg'],
    galleryLabel: 'Visual identity',
    challenges: [
      {
        icon: <FaQuestionCircle />,
        title: 'One experience, two practices',
        content: 'Balance the energy of movement with the calm of mindfulness. Shared layouts and interactions connect the experience, while red and amber distinguish each practice.',
      },
      {
        icon: <FaLightbulb />,
        title: 'Designing for the moment',
        content: 'Keep session controls clear and focused, so the interface supports the practice without demanding unnecessary attention.',
      },
    ],
    results: [
      {
        icon: <FaMobileAlt />,
        title: 'An evolving mobile product',
        content: 'A working app built with React Native, Expo, and TypeScript, bringing routines, guided sessions, and history into a shared experience. Public release is still ahead.',
      },
      {
        icon: <FaPalette />,
        title: 'A cohesive design system',
        content: 'Warm graphite surfaces, red Body accents, amber Mind accents, and Solar Gold highlights carry a consistent identity across the app.',
      },
    ],
  },
  {
    name: 'Shrine',
    image: '/shrine_background.jpg',
    status: 'Design concept',
    category: 'Mindfulness · UX/UI design',
    techStack: ['Figma', 'Photoshop', 'Balsamiq'],
    shortDescription: 'A mindfulness app for daily growth.',
    description: 'A holistic platform designed to help individuals organize and engage in mindfulness activities. The project aimed to provide users with tools for daily mindfulness exercises, guided meditations, and a way to track their personal growth over time.',
    problem: 'Users often struggle to maintain consistent mindfulness practices due to the lack of structure and personal engagement in existing apps. They also find it difficult to balance mindfulness activities with their busy schedules.',
    solution: 'Designed and prototyped an app that integrates daily mindfulness activities, personal habit tracking, and guided meditation sessions. The platform featured customized reminders and user journeys to help users stay committed to their mental well-being goals.',
    keyFeatures: [
      'Personalized Mindfulness Plans: Users could set their goals and receive tailored meditation and mindfulness routines.',
      'Daily Reminders and Notifications: Customizable reminders to help users stick to their mindfulness practice, even on hectic days.',
      'Progress Tracking: Detailed logs and visual tracking of users’ mindfulness habits and improvements over time.',
      'Cross-platform: Planned development using React Native for both iOS and Android platforms.',
    ],
    screenshots: ['/shrine_screenshot_1.png', '/shrine_screenshot_2.png', '/shrine_screenshot_3.png', '/shrine_screenshot_4.png', '/shrine_screenshot_5.png'],
    challenges: [
      {
        icon: <FaQuestionCircle />,
        title: 'Designing the User Experience',
        content: 'Faced challenges in creating an intuitive user journey that didn’t overwhelm new users while still providing depth for advanced users. Learned how to balance simplicity with functionality.',
      },
      {
        icon: <FaLightbulb />,
        title: 'Startup Partnership Issues',
        content: 'The project faced difficulties due to lack of commitment from my partner, ultimately leading to a decision to part ways. However, the design phase provided invaluable insights into managing a startup environment and navigating early-stage development challenges.',
      },
    ],
    results: [
      {
        icon: <FaFigma />,
        title: 'Prototype Completion',
        content: 'Delivered a fully functional Figma prototype with high-fidelity designs and user flows. The prototype showcased interactive elements, custom user journeys, and an integrated habit tracker.',
      },
      {
        icon: <FaSlideshare />,
        title: 'Key Takeaways',
        content: 'Gained significant experience in product design, wireframing, and managing a startup project, even though it didn’t reach full development.',
      },
    ],
    canvaLink: 'https://www.canva.com/design/DAGYgmcPfAI/VcF52ta3kBPgxeWnYSBpkg/edit?utm_content=DAGYgmcPfAI&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton',
  },
];

const Projects = ({ setProjectExpanded }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <PageLayout>
      <HeadlineContainer title="Ideas, brought to life." tagline="A selection of my work in product design and development." />
      <ProjectGrid>
        {projectData.map((project) => (
          <ProjectCard key={project.name}>
            <ProjectImage src={project.image} alt={`${project.name} visual identity`} />
            <CardBody>
              <ProjectMeta>{project.category}</ProjectMeta>
              <TitleRow><h2>{project.name}</h2><span>{project.status}</span></TitleRow>
              <ProjectDescription>{project.shortDescription}</ProjectDescription>
              <TechStack aria-label={`${project.name} tools`}>
                {project.techStack.map((tech) => <li key={tech}>{tech}</li>)}
              </TechStack>
              <DetailsButton type="button" onClick={() => setSelectedProject(project)}>
                Explore {project.name} <FaArrowRight aria-hidden="true" />
              </DetailsButton>
              {project.canvaLink && <ExternalLink href={project.canvaLink} target="_blank" rel="noopener noreferrer"><FaSlideshare aria-hidden="true" /> Presentation</ExternalLink>}
            </CardBody>
          </ProjectCard>
        ))}
      </ProjectGrid>
      {selectedProject && <ExpandedProject project={selectedProject} onClose={() => setSelectedProject(null)} setProjectExpanded={setProjectExpanded} />}
    </PageLayout>
  );
};

export default Projects;
