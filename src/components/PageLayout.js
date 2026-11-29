import React from 'react';
import styled from 'styled-components';

/* Styled Components */
const PageLayoutContainer = styled.main`
  width: 100%;
  max-width: calc(${({ theme }) => theme.layout.max} + 2 * ${({ theme }) => theme.layout.gutter});
  margin: 0 auto;
  padding: calc(${({ theme }) => theme.layout.headerHeight} + clamp(32px, 7vw, 72px))
    ${({ theme }) => theme.layout.gutter} clamp(56px, 9vw, 104px);

  &:focus {
    outline: none;
  }
`;

/* Layout Component */
const PageLayout = ({ children }) => {
  return (
    <PageLayoutContainer id="main" tabIndex={-1}>
      {children}
    </PageLayoutContainer>
  );
};

export default PageLayout;
