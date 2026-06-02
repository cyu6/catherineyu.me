import React, { useEffect, useRef } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Typography, List, ListItem, IconButton, Grid, Link, Paper, Box } from '@mui/material';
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
        minHeight: 200.00,
        minWidth: 200.00,
        highlightColor: '#e498c9',
        midtoneColor: '#a599b5',
        lowlightColor: '#016c84',
        baseColor: '#efc69b',
        speed: 1.20,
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
    <div
      ref={containerRef}
      style={{
        flexGrow: 1,
        backgroundColor: '#6ed0e6',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
      }}
    >
      <Paper sx={{ m: '1%', boxShadow: 'none', background: 'transparent', width: '20%' }}>
        <img src={name} alt="Catherine Yu" style={{ width: '100%' }} />
      </Paper>

      <Paper sx={{ m: '1%', boxShadow: 'none', background: 'transparent' }}>
        <Grid container spacing={2}>
          <Grid item xs={2} />

          {/* Desktop avatar — hidden on mobile */}
          <Grid
            item
            sx={{
              maxWidth: { xs: 0, md: 100, lg: 128 },
              maxHeight: { xs: 0, md: 100, lg: 128 },
              overflow: 'hidden',
            }}
          >
            <Link sx={linkSx} component={RouterLink as React.ElementType} to="/random">
              <img
                alt="cat with heart"
                src={head}
                style={{ margin: 'auto', display: 'block', maxWidth: '100%', maxHeight: '100%', padding: '10px' }}
              />
            </Link>
          </Grid>

          <Grid item xs={12} sm container>
            <Grid item xs container direction="column" spacing={1}>
              <Grid item>
                {/* Mobile avatar — shown on mobile only */}
                <Box
                  sx={{
                    maxWidth: { xs: 80, md: 0 },
                    maxHeight: { xs: 80, md: 0 },
                    pb: { xs: '20px', md: 0 },
                    overflow: 'hidden',
                  }}
                >
                  <Link sx={linkSx} component={RouterLink as React.ElementType} to="/random">
                    <img
                      alt="cat with heart"
                      src={head}
                      style={{ margin: 'auto', display: 'block', maxWidth: '100%', maxHeight: '100%', padding: '10px' }}
                    />
                  </Link>
                </Box>

                <Typography gutterBottom variant="h4">
                  Hi! ☺
                </Typography>
                <Typography variant="body1" gutterBottom>
                  My name is Catherine, and I&apos;m currently a software engineer on the Crypto team at Stripe. I was
                  previously on the Billing Subscriptions team for ~2 years. At Stripe, I have had the opportunity to
                  <List sx={{ listStyleType: 'disc' }}>
                    <ListItem sx={{ display: 'list-item' }}>
                      ♡ improve the Invoicing and Subscriptions frontend and API user experience
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                      ♡ redesign coupon and promotion code discounting infrastructure to be more robust
                    </ListItem>
                    <ListItem sx={{ display: 'list-item' }}>
                      ♡ lead the migration of 200+ API endpoints to a new internal service
                    </ListItem>
                  </List>
                  and recently, contribute to the{' '}
                  <a style={{ color: '#fff', textDecoration: 'none' }} href="https://remote.com/blog/crypto-payments" target="_blank" rel="noreferrer">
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
                  My interests and hobbies include learning street style dance and choreography, traveling, consuming
                  Korean media (music, TV shows, etc.), and reading science fiction and memoirs.
                </Typography>
                <Typography variant="body1" gutterBottom>
                  You can contact me by email at{' '}
                  <a href="mailto:catyu6000@gmail.com">catyu6000@gmail.com</a> or check out the links below!
                </Typography>
              </Grid>

              <Grid item>
                <IconButton sx={iconSx} aria-label="email" disableRipple href="mailto:catyu6000@gmail.com" target="_blank">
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
                <IconButton
                  sx={iconSx}
                  aria-label="github"
                  disableRipple
                  href="https://github.com/cyu6"
                  target="_blank"
                >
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
              </Grid>
            </Grid>
          </Grid>

          <Grid item xs={2} />
        </Grid>
      </Paper>
    </div>
  );
}
