import { createTheme } from '@mui/material/styles';
import green from '@mui/material/colors/green';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#016C84',
    },
    secondary: {
      main: green[500],
    },
  },
  typography: {
    fontFamily: ['Rubik', 'sans-serif'].join(','),
  },
});
