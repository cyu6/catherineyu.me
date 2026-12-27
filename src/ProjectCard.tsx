import { Box, Link, Typography } from '@mui/material';

export interface Project {
  name: string;
  time: string;
  role?: string;
  description: string;
  tools?: string;
  img?: string;
  imgAlt?: string;
  /** CSS object-position, to keep the subject in frame when cropped. */
  imgPosition?: string;
  links?: { label: string; href: string }[];
}

export default function ProjectCard({ project }: { project: Project }) {
  const { name, time, role, description, tools, img, imgAlt, imgPosition, links } = project;

  return (
    <Box component="article" sx={{ minWidth: 0 }}>
      {img && (
        <Box
          component="img"
          src={img}
          alt={imgAlt ?? ''}
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            aspectRatio: '8 / 5',
            objectFit: 'cover',
            objectPosition: imgPosition,
            borderRadius: '10px',
            mb: 2.5,
          }}
        />
      )}
      <Typography variant="h5" component="h2" sx={{ lineHeight: 1.25 }}>
        {name}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
        {role ? `${time}, ${role}` : time}
      </Typography>
      <Typography variant="body1" sx={{ mt: 1.5, maxWidth: '62ch' }}>
        {description}
      </Typography>
      {tools && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          {tools}
        </Typography>
      )}
      {links && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: 3, mt: 1 }}>
          {links.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                py: 0.75,
                fontWeight: 500,
                color: 'primary.main',
                textUnderlineOffset: '4px',
                textDecorationColor: 'rgba(1, 108, 132, 0.35)',
                '&:hover': { textDecorationColor: 'currentColor' },
              }}
            >
              {label}
            </Link>
          ))}
        </Box>
      )}
    </Box>
  );
}
