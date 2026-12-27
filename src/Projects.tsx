import { Box, Typography } from '@mui/material';
import FogBackground from './FogBackground';
import NavBar from './NavBar';
import ProjectCard, { type Project } from './ProjectCard';

import salesforce from './images/projects/slack_internship.jpg';
import digitalhubris from './images/projects/digital_hubris.jpg';
import choreomaster from './images/projects/blackpink_output.jpg';
import greyswan from './images/projects/step_internship.jpg';
import avatar from './images/projects/avatar.jpg';
import rootconfig from './images/projects/ep_internship.jpg';

// Newest first. Projects without an image are shown as text above the photo grid.
const projects: Project[] = [
  {
    name: 'KoKo Land',
    time: 'Spring 2022',
    description:
      "Led KoKo Pops, Princeton's only K-pop dance company, as Assistant Artistic Director. Produced a 2.5 hour long showcase with 20+ dance covers and student videos.",
    links: [
      {
        label: 'Watch the show (YouTube)',
        href: 'https://www.youtube.com/playlist?list=PLJxQ234oAm2Z0g1xmjQae1Y1YzheGT_sR',
      },
    ],
  },
  {
    name: 'Algorand (Senior Thesis)',
    time: 'Spring 2022',
    description:
      'Researched a potential cheating mechanism in a proof of stake blockchain (Algorand). Created and ran a simulation that models the strategy and showed that cheating rewards are necessarily bounded, with the overall goal of supporting proof of stake blockchains.',
    links: [
      { label: 'Paper 1 (arxiv)', href: 'https://doi.org/10.48550/arXiv.2207.07996' },
      { label: 'Paper 2 (arxiv)', href: 'https://doi.org/10.48550/arXiv.2406.15282' },
    ],
  },
  {
    name: 'Salesforce Day One Web Campaign',
    time: 'Summer 2021',
    role: 'Frontend Software Engineering Intern',
    description:
      'Created landing page and updated web assets for day one of the Salesforce acquisition of Slack which garnered 2,350 views within 3 days of launch. Main project on the Customer Acquisition team.',
    tools: 'XHP/Hacklang, JavaScript, LESS/CSS',
    img: salesforce,
    imgAlt: 'Catherine with two teammates and a dog outside a brick building',
    imgPosition: 'center 45%',
    links: [{ label: 'Landing page', href: 'https://slack.engineering/mergers-and-acquisitions-as-a-slack-intern/' }],
  },
  {
    name: 'Digital Hubris',
    time: 'Spring 2021',
    description:
      'Short animation that explores the concept of transformations in digital media and art through the Greek myth of Icarus. Final project for STC 209B: Transformations in Engineering and the Arts.',
    tools: 'Blender, Unity',
    img: digitalhubris,
    imgAlt: 'A blue winged figure flying among white blocks on black',
    links: [
      { label: 'Watch the video', href: 'https://vimeo.com/541475491' },
      {
        label: "More about the course (Spring '21)",
        href: 'https://cst.princeton.edu/teaching-learning/stcegrmus-209-transformations-engineering-and-arts',
      },
    ],
  },
  {
    name: 'Choreo Master',
    time: 'Fall 2020',
    description:
      'Choreo Master is a video processing pipeline that provides users with actionable feedback on their choreography by comparing their body movements to a user-provided reference video. Final project for COS429: Computer Vision.',
    tools: 'Python, Jupyter notebook',
    img: choreomaster,
    imgAlt: 'Two dancers side by side with pose-tracking lines drawn over them',
    imgPosition: 'center 60%',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/michelle-w/choreo-master' },
      {
        label: 'Project writeup paper',
        href: 'https://drive.google.com/file/d/116eIZNgyG5-JrbLfggvn4U5zmKJNlJFt/view?usp=sharing',
      },
    ],
  },
  {
    name: 'GreySwan',
    time: 'Summer 2020',
    role: 'STEP Intern',
    description:
      'Designed and developed alert management and configuration features for an internal metrics monitoring tool used by the Play Analytics team at Google. Created an open source web application prototype; full stack development with focus on frontend.',
    tools: 'React, JavaScript, Java, Material UI, Jest, Enzyme, Google AppEngine',
    img: greyswan,
    imgAlt: 'Video call with the five members of the GreySwan team',
    imgPosition: '30% center',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/googleinterns/step187-2020' },
      { label: 'Figma file', href: 'https://www.figma.com/file/Uj6zHk4pQZ9TBHVWBsnooG/Capstone-UI' },
    ],
  },
  {
    name: 'Avatar: The Last Infinite Runner',
    time: 'Spring 2020',
    description:
      "Infinite runner game based on the TV show 'Avatar: The Last Airbender'. Play as Aang, the last Avatar, and defend against four obstacles by bending the four elements. Final project for COS 426: Computer Graphics.",
    tools: 'JavaScript, THREE.js graphics library, Blender',
    img: avatar,
    imgAlt: 'Title screen of Avatar: The Last Infinite Runner',
    imgPosition: 'center top',
    links: [
      { label: 'GitHub Repository', href: 'https://github.com/cyu6/avatar-runner' },
      { label: 'Play the game', href: 'https://cyu6.github.io/avatar-runner' },
    ],
  },
  {
    name: 'Root Config Cleanup',
    time: 'Summer 2019',
    role: 'Engineering Practicum Intern',
    description:
      'Implemented a server that routinely checks root configuration files and deletes expired and unused files to free up storage for the CDPush (Config and Data Push) team within Google Cloud.',
    tools: 'C++, SQL, Go, file systems, distributed systems, Google infrastructures',
    img: rootconfig,
    imgAlt: 'Catherine and a colleague in front of a glass Google office building',
    imgPosition: 'center 90%',
  },
];

const gridSx = {
  display: 'grid',
  gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
  columnGap: { md: 7, lg: 9 },
  rowGap: { xs: 6, md: 8 },
};

export default function Projects() {
  return (
    <>
      <FogBackground wash={0.6} />
      <NavBar />

      <Box
        component="main"
        sx={{
          maxWidth: 1080,
          mx: 'auto',
          px: { xs: 3, sm: 6 },
          pt: { xs: '150px', md: '176px' },
          pb: { xs: 8, md: 12 },
          color: 'text.primary',
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{ fontSize: { xs: 32, md: 44 }, lineHeight: 1.1, mb: { xs: 5, md: 7 } }}
        >
          some cool things I&apos;ve worked on
        </Typography>

        <Box sx={{ ...gridSx, mb: { xs: 6, md: 9 } }}>
          {projects
            .filter((p) => !p.img)
            .map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
        </Box>
        <Box sx={gridSx}>
          {projects
            .filter((p) => p.img)
            .map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
        </Box>
      </Box>
    </>
  );
}
