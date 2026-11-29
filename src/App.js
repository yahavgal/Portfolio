import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { theme } from './themes';
import Layout from './components/Layout';

/* App Component */
function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Layout />
      </Router>
    </ThemeProvider>
  );
}

export default App;
