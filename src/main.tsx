import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme';
import AppRoutes from './Routes';
import './index.css';

const container = document.getElementById('root')!;
createRoot(container).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </ThemeProvider>
  </React.StrictMode>
);
