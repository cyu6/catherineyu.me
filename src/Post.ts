import placeholder from './images/sunset.jpg';

export interface Post {
  path: string;
  title: string;
  date: string;
  image: string;
  blurb: string;
  notionId: string;
}

const firstPost: Post = {
  path: 'first-post',
  title: 'Starting a personal website...',
  date: '12/28/2020',
  image: placeholder,
  blurb: 'Welcome to my personal website!',
  notionId: 'fd0fa58588e04c1cbb30a45917bc6712',
};

export const posts: Post[] = [firstPost];
