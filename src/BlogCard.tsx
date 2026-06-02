import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Card, CardActions, CardContent, CardMedia, Button, Typography } from '@mui/material';
import { Post } from './Post';

interface BlogCardProps {
  post: Post;
  path: string;
}

export default function BlogCard({ post, path }: BlogCardProps) {
  return (
    <Card sx={{ maxWidth: '70%', mx: 'auto', mb: '50px' }}>
      <CardMedia component="img" sx={{ height: 300 }} image={post.image} title={post.title} />
      <CardContent>
        <Typography variant="h5" component="h3">
          {post.title}
        </Typography>
        <Typography gutterBottom variant="body2" color="text.secondary" component="p">
          {post.date}
        </Typography>
        <Typography gutterBottom variant="body2" component="p">
          {post.blurb}
        </Typography>
      </CardContent>
      <CardActions>
        <Button
          size="small"
          color="primary"
          component={RouterLink as React.ElementType}
          to={`blog/${path}`}
        >
          Read More
        </Button>
      </CardActions>
    </Card>
  );
}
