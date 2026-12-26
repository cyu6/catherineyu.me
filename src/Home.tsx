import React, { useEffect, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Typography, List, ListItem, IconButton, Link, Box, GlobalStyles } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import MusicNoteRoundedIcon from '@mui/icons-material/MusicNoteRounded';
import ArticleIcon from '@mui/icons-material/Article';
import FOG from 'vanta/dist/vanta.fog.min';
import * as THREE from 'three';
import name from './name-cropped.svg';
import head from './cat_with_heart.png';
import './App.css';

const iconSx = { color: 'white', mr: '10px' };
const linkSx = { textDecoration: 'none', color: '#fff' };

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const vantaRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    if (!vantaRef.current && containerRef.current) {
      vantaRef.current = FOG({
        el: containerRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.0,
        minWidth: 200.0,
        highlightColor: '#e498c9',
        midtoneColor: '#a599b5',
        lowlightColor: '#016c84',
        baseColor: '#efc69b',
        speed: 1.2,
      });
    }
    return () => {
      if (vantaRef.current) {
        vantaRef.current.destroy();
        vantaRef.current = null;
      }
    };
  }, []);

  return (
    <>
      {/* Match the fog so the default blue never shows when overscrolling */}
      <GlobalStyles styles={{ html: { backgroundColor: '#efc69b' } }} />

      {/* Fog stays fixed to the viewport while the content scrolls over it */}
      <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: -1 }} />

      <Box
        sx={{
          minHeight: '100vh',
          boxSizing: 'border-box',
          color: 'text.primary',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          px: { xs: 3, sm: 6 },
          py: { xs: 5, sm: 6 },
        }}
      >
        <Box
          component="img"
          src={name}
          alt="Catherine Yu"
          sx={{ display: 'block', width: { xs: 180, sm: 220, md: '20vw' }, maxWidth: 320, mb: { xs: 3, md: 4 } }}
        />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            alignItems: 'flex-start',
            gap: { xs: 2, md: 3 },
            width: '100%',
            maxWidth: 960,
          }}
        >
          <Link
            sx={{ ...linkSx, flexShrink: 0, width: { xs: 64, md: 90, lg: 108 } }}
            component={RouterLink as React.ElementType}
            to="/random"
          >
            <img alt="cat with heart" src={head} style={{ display: 'block', width: '100%' }} />
          </Link>

          <Box sx={{ minWidth: 0 }}>
            <Typography gutterBottom variant="h4">
              Hi! ☺
            </Typography>
            <Typography component="div" variant="body1" gutterBottom>
              My name is Catherine, and I&apos;m currently a software engineer on the Crypto team at Stripe. I was
              previously on the Billing Subscriptions team for ~2 years. At Stripe, I have had the opportunity to
              <List>
                <ListItem sx={{ display: 'list-item', py: 0.5 }}>
                  ♡ improve the Invoicing and Subscriptions frontend and API user experience
                </ListItem>
                <ListItem sx={{ display: 'list-item', py: 0.5 }}>
                  ♡ redesign coupon and promotion code discounting infrastructure to be more robust
                </ListItem>
                <ListItem sx={{ display: 'list-item', py: 0.5 }}>
                  ♡ lead the migration of 200+ API endpoints to a new internal service
                </ListItem>
              </List>
              and recently, contribute to the{' '}
              <a
                style={{ color: '#fff', textDecoration: 'none' }}
                href="https://remote.com/blog/crypto-payments"
                target="_blank"
                rel="noreferrer"
              >
                re-launch
              </a>{' '}
              of our stablecoin payouts product!
            </Typography>
            <Typography variant="body1" gutterBottom>
              I graduated from Princeton University as a Mathematics major with a minor in Computer Science.
              <br />
              Previously, I was at Slack on the{' '}
              <a
                style={{ color: '#fff', textDecoration: 'none' }}
                href="https://slack.engineering/mergers-and-acquisitions-as-a-slack-intern/"
                target="_blank"
                rel="noreferrer"
              >
                Customer Acquisition team
              </a>{' '}
              and at Google on the CDPush and Play Analytics teams.&nbsp;
              <Link sx={linkSx} component={RouterLink as React.ElementType} to="/projects">
                Learn more about what I&apos;ve worked on.
              </Link>
            </Typography>
            <Typography variant="body1" gutterBottom>
              My interests and hobbies include learning street style dance and choreography, traveling, consuming Korean
              media (music, TV shows, etc.), and reading science fiction and memoirs.
            </Typography>
            <Typography variant="body1" gutterBottom>
              You can contact me by email at <a href="mailto:catyu6000@gmail.com">catyu6000@gmail.com</a> or check out
              the links below!
            </Typography>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', ml: '-8px', mt: 1 }}>
              <IconButton
                sx={iconSx}
                aria-label="email"
                disableRipple
                href="mailto:catyu6000@gmail.com"
                target="_blank"
              >
                <EmailIcon />
              </IconButton>
              <IconButton
                sx={iconSx}
                aria-label="resume"
                disableRipple
                href="https://drive.google.com/file/d/1dr7A17C_NoEbiZBC9lLW9_KYUZwoWou0/view?usp=sharing"
                target="_blank"
              >
                <ArticleIcon />
              </IconButton>
              <IconButton
                sx={iconSx}
                aria-label="linkedin"
                disableRipple
                href="https://www.linkedin.com/in/catyu/"
                target="_blank"
              >
                <LinkedInIcon />
              </IconButton>
              <IconButton sx={iconSx} aria-label="github" disableRipple href="https://github.com/cyu6" target="_blank">
                <GitHubIcon />
              </IconButton>
              <IconButton
                sx={iconSx}
                aria-label="spotify"
                disableRipple
                href="https://open.spotify.com/playlist/3HFs0XE0EJaSJV7qSniPkX?si=NdbuwTq1SzuYG8iv-xlLSw"
                target="_blank"
              >
                <MusicNoteRoundedIcon />
              </IconButton>
              <IconButton
                sx={iconSx}
                aria-label="instagram"
                disableRipple
                href="https://www.instagram.com/ccdancejournal/"
                target="_blank"
              >
                <InstagramIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
