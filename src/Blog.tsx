import { Outlet, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { Typography } from '@mui/material';
import './Blog.css';
import BlogCard from './BlogCard';
import NavBar from './NavBar';
import ErrorPage from './ErrorPage';
import { posts } from './Post';

const piecePathToPost = new Map(
  // Add entries here to enable blog posts: ["slug", posts[index]]
);

function getNotionDoc(notionDocId: string) {
  fetch('https://potion-api.now.sh/html?id=' + notionDocId)
    .then((res) => res.text())
    .then((text) => {
      const container = document.getElementById('postContainer');
      if (container) container.innerHTML = text;
    });
}

export function BlogMain() {
  return (
    <div className="BlogMain">
      <Typography gutterBottom variant="h2">
        hello stranger!
      </Typography>
      {[...piecePathToPost.entries()].map(([key, value]) => (
        <BlogCard key={key} post={value} path={key} />
      ))}
    </div>
  );
}

export function BlogPiece() {
  const { piecePath = '' } = useParams<{ piecePath: string }>();

  useEffect(() => {
    const post = piecePathToPost.get(piecePath);
    if (post) {
      getNotionDoc(post.notionId);
    }
  }, [piecePath]);

  if (!piecePathToPost.has(piecePath)) {
    return <ErrorPage />;
  }

  return (
    <div className="BlogPiece">
      <div id="postContainer" />
    </div>
  );
}

export default function Blog() {
  return (
    <div className="Blog" style={{ paddingTop: '140px' }}>
      <NavBar />
      <Outlet />
    </div>
  );
}
