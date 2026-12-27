import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme';
import AppRoutes from './Routes';
import './index.css';

// Keep old links working: the site used to use hash URLs like /#/projects
if (window.location.hash.startsWith('#/')) {
  // Strip extra leading slashes so the path can never be read as another host
  window.history.replaceState(null, '', '/' + window.location.hash.slice(1).replace(/^\/+/, ''));
}

const container = document.getElementById('root')!;
createRoot(container).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
