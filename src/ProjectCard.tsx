import { Card, CardActions, CardContent, CardMedia, Button, Typography } from '@mui/material';

interface ProjectCardProps {
  img?: string;
  name: string;
  time: string;
  description: string;
  tools?: string;
  path?: string;
  link?: string;
  path2?: string;
  link2?: string;
}

export default function ProjectCard(props: ProjectCardProps) {
  return (
    <Card sx={{ maxWidth: 500, mb: '50px' }}>
      {props.img && (
        <CardMedia component="img" sx={{ height: 250 }} image={props.img} title={props.name} />
      )}
      <CardContent>
        <Typography variant="h5" component="h2">
          {props.name}
        </Typography>
        <Typography gutterBottom variant="body2" color="text.secondary" component="p">
          {props.time}
        </Typography>
        <Typography gutterBottom variant="body2" component="p">
          {props.description}
        </Typography>
        <Typography variant="body2" color="text.secondary" component="p">
          {props.tools}
        </Typography>
      </CardContent>
      <CardActions>
        {props.path && (
          <Button size="small" color="primary" href={props.path} target="_blank" rel="noopener noreferrer">
            {props.link}
          </Button>
        )}
        {props.path2 && (
          <Button size="small" color="primary" href={props.path2} target="_blank" rel="noopener noreferrer">
            {props.link2}
          </Button>
        )}
      </CardActions>
    </Card>
  );
}
