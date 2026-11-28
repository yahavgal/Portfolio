import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { FaArrowLeft, FaExternalLinkAlt } from 'react-icons/fa';
import styled from 'styled-components';

const Dialog = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.textPrimary};
`;

const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  padding: 20px max(24px, calc((100vw - 1000px) / 2));
  border-bottom: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.componentBackground};
  h2 { font-size: 1.25rem; }
  @media (max-width: 480px) { padding: 16px 20px; }
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  padding: 10px 14px;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 10px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.textPrimary};
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  &:hover { border-color: ${({ theme }) => theme.accent}; }
`;

const TabList = styled.div`
  display: flex;
  gap: 6px;
  flex-shrink: 0;
  overflow-x: auto;
  padding: 16px max(24px, calc((100vw - 1000px) / 2));
  border-bottom: 1px solid ${({ theme }) => theme.border};
  @media (max-width: 480px) { padding: 12px 16px; gap: 2px; }
`;

const Tab = styled.button`
  padding: 12px 18px;
  border: 1px solid ${({ $active, theme }) => $active ? theme.accent : 'transparent'};
  border-radius: 8px;
  background: ${({ $active, theme }) => $active ? theme.componentBackground : 'transparent'};
  color: ${({ $active, theme }) => $active ? theme.textPrimary : theme.textSecondary};
  font: inherit;
  font-size: 0.85rem;
  cursor: pointer;
  white-space: nowrap;
  &:hover { color: ${({ theme }) => theme.accent}; }
  @media (max-width: 480px) { padding: 11px 9px; font-size: 0.75rem; }
`;

const Content = styled.div`
  flex: 1;
  overflow-y: auto;
  overscroll-behavior: contain;
  width: 100%;
  padding: 36px max(24px, calc((100vw - 1000px) / 2)) 60px;
  h3 { font-size: 1.5rem; margin-bottom: 18px; }
  h4 { font-size: 1.05rem; margin: 28px 0 12px; }
  p { color: ${({ theme }) => theme.textSecondary}; line-height: 1.85; max-width: 76ch; }
  @media (max-width: 480px) { padding: 24px 20px 40px; }
`;

const Status = styled.p`
  color: ${({ theme }) => theme.gold} !important;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 16px;
`;

const Gallery = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr));
  gap: 18px;
  margin-top: 18px;
  a {
    display: block;
    border: 1px solid ${({ theme }) => theme.border};
    border-radius: 14px;
    overflow: hidden;
    background: ${({ theme }) => theme.componentBackground};
  }
  img { display: block; width: 100%; max-height: 460px; object-fit: contain; }
`;

const FeatureList = styled.ul`
  padding: 0;
  list-style: none;
  margin-top: 24px;
  display: grid;
  gap: 14px;
  li {
    padding: 18px 20px;
    background: ${({ theme }) => theme.componentBackground};
    border: 1px solid ${({ theme }) => theme.border};
    border-left: 3px solid ${({ theme }) => theme.accent};
    border-radius: 10px;
    color: ${({ theme }) => theme.textSecondary};
    line-height: 1.75;
  }
`;

const DetailBlock = styled.section`
  padding: 24px;
  margin: 18px 0;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.componentBackground};
  border-radius: 14px;
  h4 { display: flex; align-items: center; gap: 12px; margin: 0 0 14px; }
  svg { color: ${({ theme }) => theme.gold}; flex-shrink: 0; }
`;

const PresentationLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: ${({ theme }) => theme.gold};
  text-decoration: none;
  margin-top: 24px;
`;

const sections = [
  { id: 'description', label: 'Overview' },
  { id: 'features', label: 'Features' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'results', label: 'Results' },
];

const ExpandedProject = ({ project, onClose, setProjectExpanded }) => {
  const [activeTab, setActiveTab] = useState('description');
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const contentRef = useRef(null);
  const tabRefs = useRef([]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setProjectExpanded(true);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      setProjectExpanded(false);
      previousFocus?.focus();
    };
  }, [setProjectExpanded]);

  const selectTab = (id) => {
    setActiveTab(id);
    if (contentRef.current) contentRef.current.scrollTop = 0;
  };

  const handleTabKey = (event, index) => {
    let nextIndex;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % sections.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index + sections.length - 1) % sections.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = sections.length - 1;
    else return;
    event.preventDefault();
    selectTab(sections[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  const handleDialogKey = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== 'Tab') return;
    const elements = dialogRef.current.querySelectorAll('a[href], button:not([disabled]):not([tabindex="-1"]), [tabindex="0"]');
    const first = elements[0];
    const last = elements[elements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  return createPortal(
    <Dialog ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" onKeyDown={handleDialogKey}>
      <Header>
        <BackButton type="button" ref={closeRef} onClick={onClose}><FaArrowLeft aria-hidden="true" /> All projects</BackButton>
        <h2 id="project-dialog-title">{project.name}</h2>
      </Header>
      {!project.overviewOnly && <TabList role="tablist" aria-label={`${project.name} details`}>
        {sections.map((section, index) => (
          <Tab key={section.id} type="button" role="tab" id={`project-tab-${section.id}`} aria-controls={`project-panel-${section.id}`} aria-selected={activeTab === section.id} tabIndex={activeTab === section.id ? 0 : -1} $active={activeTab === section.id} ref={(element) => { tabRefs.current[index] = element; }} onClick={() => selectTab(section.id)} onKeyDown={(event) => handleTabKey(event, index)}>
            {section.label}
          </Tab>
        ))}
      </TabList>}
      <Content ref={contentRef} role={project.overviewOnly ? 'region' : 'tabpanel'} id={`project-panel-${activeTab}`} aria-label={project.overviewOnly ? `${project.name} overview` : undefined} aria-labelledby={project.overviewOnly ? undefined : `project-tab-${activeTab}`} tabIndex={0}>
        {activeTab === 'description' && (
          <>
            <Status>{project.status}</Status>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <h4>{project.galleryLabel || 'Screenshots'}</h4>
            <Gallery>
              {project.screenshots.map((image, index) => (
                <a key={image} href={image} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.name} ${project.galleryLabel ? 'visual identity' : `screenshot ${index + 1}`} in a new tab`}>
                  <img src={image} alt={`${project.name} ${project.galleryLabel ? 'visual identity' : `screenshot ${index + 1}`}`} />
                </a>
              ))}
            </Gallery>
            {project.canvaLink && <PresentationLink href={project.canvaLink} target="_blank" rel="noopener noreferrer">View presentation <FaExternalLinkAlt aria-hidden="true" /></PresentationLink>}
          </>
        )}
        {activeTab === 'features' && (
          <>
            <h3>The problem</h3><p>{project.problem}</p>
            <h4>The approach</h4><p>{project.solution}</p>
            <h4>Key features</h4>
            <FeatureList>{project.keyFeatures.map((feature) => <li key={feature}>{feature}</li>)}</FeatureList>
          </>
        )}
        {activeTab === 'challenges' && <><h3>Challenges & learnings</h3>{project.challenges.map((item) => <DetailBlock key={item.title}><h4>{item.icon}{item.title}</h4><p>{item.content}</p></DetailBlock>)}</>}
        {activeTab === 'results' && <><h3>Results & progress</h3>{project.results.map((item) => <DetailBlock key={item.title}><h4>{item.icon}{item.title}</h4><p>{item.content}</p></DetailBlock>)}</>}
      </Content>
    </Dialog>,
    document.body,
  );
};

export default ExpandedProject;
