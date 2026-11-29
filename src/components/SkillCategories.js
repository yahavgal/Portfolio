import React from 'react';
import styled from 'styled-components';
import { disciplineColor } from '../themes';
import { skills } from '../content/profile';

/* Styled Components */
const SkillsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px 32px;

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SkillGroup = styled.div`
  h3 {
    display: flex;
    align-items: center;
    gap: 10px;
    padding-bottom: 12px;
    border-bottom: 1px solid ${({ theme }) => theme.color.line};
    font-size: 0.98rem;
    font-weight: 500;
  }

  /* The dot carries the discipline: red for code, amber for design, gold for both. */
  h3::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ $discipline }) => disciplineColor[$discipline]};
    box-shadow: 0 0 12px ${({ $discipline }) => disciplineColor[$discipline]};
  }

  ul {
    margin-top: 12px;
    list-style: none;
  }

  li {
    padding: 5px 0;
    color: ${({ theme }) => theme.color.textMuted};
    font-size: 0.96rem;
    line-height: 1.5;
  }
`;

/* Component */
const SkillCategories = () => {
  return (
    <SkillsContainer>
      {skills.map(({ title, discipline, items }) => (
        <SkillGroup key={title} $discipline={discipline}>
          <h3>{title}</h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </SkillGroup>
      ))}
    </SkillsContainer>
  );
};

export default SkillCategories;
