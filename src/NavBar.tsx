import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { AppBar, Toolbar, Button, Divider } from '@mui/material';
import { styled } from '@mui/material/styles';
import name from './name-cropped.svg';
import './App.css';

const CustomButton = styled(Button)<{ to?: string; component?: React.ElementType }>({
  textTransform: 'none',
  fontSize: 16,
  '&:hover': {
    backgroundColor: 'transparent',
    boxShadow: 'none',
    textDecoration: 'underline',
  },
});

export default function NavBar() {
  return (
    <React.Fragment>
      <AppBar position="absolute" color="transparent" sx={{ boxShadow: 'none' }}>
        <img id="logo" src={name} alt="logo" width="150px" />
        <Toolbar variant="dense" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <CustomButton
            variant="text"
            color="primary"
            disableRipple
            sx={{ m: 1 }}
            component={RouterLink as React.ElementType}
            to="/"
          >
            about/home
          </CustomButton>
          <CustomButton
            variant="text"
            color="primary"
            disableRipple
            sx={{ m: 1 }}
            component={RouterLink as React.ElementType}
            to="/projects"
          >
            projects/work
          </CustomButton>
        </Toolbar>
        <Divider variant="middle" />
      </AppBar>
    </React.Fragment>
  );
}
