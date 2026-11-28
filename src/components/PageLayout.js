import React from 'react';
import styled from 'styled-components';

/* Styled Components */
const PageLayoutContainer = styled.main`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  min-height: 100vh;
  padding: 110px 24px 48px;

  @media (max-width: 768px) {
    padding: 90px 20px 40px;
  }

  @media (max-width: 480px) {
    padding: 88px 16px 32px;
  }
`;

/* Layout Component */
const PageLayout = ({ children }) => {
  return <PageLayoutContainer>{children}</PageLayoutContainer>;
};

export default PageLayout;
