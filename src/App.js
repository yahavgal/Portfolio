import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
import { darkTheme } from "./themes";
import Layout from "./components/Layout";

/* Styled Components */
const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${(props) => props.theme.background};
  color: ${(props) => props.theme.textPrimary};
`;

/* App Component */
function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <Router>
        <AppContainer>
          <Layout />
        </AppContainer>
      </Router>
    </ThemeProvider>
  );
}

export default App;
