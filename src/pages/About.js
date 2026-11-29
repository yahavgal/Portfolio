import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiDownload } from 'react-icons/fi';
import { ButtonAnchor, ButtonLink } from '../components/Button';
import HeadlineContainer from '../components/HeadlineContainer';
import PageLayout from '../components/PageLayout';
import { Section, SectionBody, SectionTitle } from '../components/Section';
import SkillCategories from '../components/SkillCategories';
import usePageTitle from '../hooks/usePageTitle';
import { about, education, experience, facts } from '../content/profile';
import { site } from '../content/site';
import { rise, stagger } from '../motion';

/* Styled Components */
const Intro = styled(motion.div)`
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: start;
  gap: clamp(28px, 5vw, 72px);

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const Story = styled.div`
  p {
    max-width: 60ch;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: clamp(1.02rem, 1.4vw, 1.12rem);
    line-height: 1.75;
  }

  p + p {
    margin-top: 16px;
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
`;

const Facts = styled.dl`
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background: ${({ theme }) => theme.color.surface};

  div {
    padding: 18px 22px;
  }

  div + div {
    border-top: 1px solid ${({ theme }) => theme.color.line};
  }

  dt {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 0.8rem;
  }

  dd {
    margin-top: 2px;
    font-size: 0.98rem;
  }
`;

const Timeline = styled.ol`
  list-style: none;

  li {
    display: grid;
    grid-template-columns: 132px minmax(0, 1fr) auto;
    align-items: start;
    gap: 4px 24px;
    padding: 18px 0;
    border-top: 1px solid ${({ theme }) => theme.color.line};
  }

  li:last-child {
    border-bottom: 1px solid ${({ theme }) => theme.color.line};
  }

  time {
    color: ${({ theme }) => theme.color.textFaint};
    font-size: 0.9rem;
    font-variant-numeric: tabular-nums;
    line-height: 1.7;
  }

  h3 {
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5;
  }

  h3 span {
    color: ${({ theme }) => theme.color.textMuted};
    font-weight: 400;
  }

  p {
    max-width: 60ch;
    margin-top: 4px;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 0.96rem;
    line-height: 1.65;
  }

  /* On narrow screens the date and the tag share the first row. */
  @media (max-width: 560px) {
    li {
      grid-template-columns: minmax(0, 1fr) auto;
    }

    li > div {
      grid-column: 1 / -1;
      grid-row: 2;
    }
  }
`;

// Says which kind of work a row is: product work is tinted, the rest is neutral.
const Kind = styled.span`
  padding: 3px 10px;
  border: 1px solid ${({ theme, $product }) => ($product ? `rgba(${theme.rgb.gold}, 0.5)` : theme.color.lineStrong)};
  border-radius: ${({ theme }) => theme.radius.pill};
  color: ${({ theme, $product }) => ($product ? theme.color.gold : theme.color.textMuted)};
  font-size: 0.76rem;
  line-height: 1.5;
  white-space: nowrap;
`;

const Closing = styled(motion.div)`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 20px 32px;
  margin-top: clamp(48px, 7vw, 88px);
  padding: clamp(24px, 4vw, 40px);
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.lg};
  background:
    radial-gradient(70% 140% at 100% 0%, rgba(${({ theme }) => theme.rgb.mind}, 0.12), transparent 60%),
    ${({ theme }) => theme.color.surface};

  h2 {
    font-size: clamp(1.4rem, 2.6vw, 1.9rem);
    letter-spacing: -0.03em;
  }

  p {
    margin-top: 6px;
    color: ${({ theme }) => theme.color.textMuted};
  }
`;

/* About Page */
const About = () => {
  usePageTitle('About');

  return (
    <PageLayout>
      <HeadlineContainer title="Hi, I’m Yahav." tagline={about.lead} />

      <motion.div variants={stagger(0.09, 0.25)} initial="hidden" animate="show">
        <Intro variants={rise}>
          <Story>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Actions>
              <ButtonAnchor href={site.resume} download={site.resumeFileName}>
                Download CV <FiDownload aria-hidden="true" />
              </ButtonAnchor>
              <ButtonAnchor href={site.links.github} target="_blank" rel="noopener noreferrer" $variant="secondary">
                GitHub <FiArrowUpRight aria-hidden="true" />
              </ButtonAnchor>
              <ButtonAnchor href={site.links.linkedin} target="_blank" rel="noopener noreferrer" $variant="secondary">
                LinkedIn <FiArrowUpRight aria-hidden="true" />
              </ButtonAnchor>
            </Actions>
          </Story>
          <Facts>
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </Facts>
        </Intro>

        <Section variants={rise} aria-labelledby="about-skills">
          <SectionTitle id="about-skills">What I work with</SectionTitle>
          <SectionBody>
            <SkillCategories />
          </SectionBody>
        </Section>

        <Section variants={rise} aria-labelledby="about-experience">
          <SectionTitle id="about-experience">Experience</SectionTitle>
          <SectionBody>
            <Timeline>
              {experience.map(({ role, place, period, kind, text }) => (
                <li key={place}>
                  <time>{period}</time>
                  <div>
                    <h3>
                      {role}<span>, {place}</span>
                    </h3>
                    <p>{text}</p>
                  </div>
                  <Kind $product={kind === 'Product'}>{kind}</Kind>
                </li>
              ))}
            </Timeline>
          </SectionBody>
        </Section>

        <Section variants={rise} aria-labelledby="about-education">
          <SectionTitle id="about-education">Education</SectionTitle>
          <SectionBody>
            <Timeline>
              {education.map(({ title, place, period }) => (
                <li key={title}>
                  <time>{period}</time>
                  <div>
                    <h3>
                      {title}<span>, {place}</span>
                    </h3>
                  </div>
                </li>
              ))}
            </Timeline>
          </SectionBody>
        </Section>

        <Closing variants={rise}>
          <div>
            <h2>Looking for a designer who codes?</h2>
            <p>I’m open to work and happy to talk.</p>
          </div>
          <ButtonLink to="/contact">Get in touch</ButtonLink>
        </Closing>
      </motion.div>
    </PageLayout>
  );
};

export default About;
