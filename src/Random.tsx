import { Grid } from '@mui/material';
import NavBar from './NavBar';
import './Random.css';

export default function Random() {
  return (
    <div className="Random">
      <NavBar />
      <Grid container spacing={2} className="Random-content">
        <Grid item xs={3} />
        <Grid item xs={6}>
          <p id="centered">you clicked on the cat!</p>
          <h3 id="centered">here are some random things to know about me</h3>
          <p>i am currently...</p>
          <ul>
            <li>
              reading: <i>Parable of the Sower</i> by Octavia E. Butler
            </li>
            <li>
              listening to: &ldquo;Go On Then, Love&rdquo; by Said The Sky, The Maine{' '}
              <a href="https://open.spotify.com/track/0Ux2vG5O8Odi5WCiPARWw8?si=69afc58e1b8a4355" target="_blank" rel="noreferrer">
                (on Spotify)
              </a>
            </li>
            <li>
              learning choreo at: Modega{' '}
              <a href="https://moversbodega.com/" target="_blank" rel="noreferrer">
                (in LIC)
              </a>
            </li>
            <li>
              watching: <i>The White Lotus, Season 3</i>{' '}
              <a href="https://play.max.com/show/14f9834d-bc23-41a8-ab61-5c8abdbea505" target="_blank" rel="noreferrer">
                (on Hulu)
              </a>
            </li>
            <li>working on: building a healthier lifestyle (eating healthier, sleeping regularly, exercising)</li>
            <li>thinking about: investing in the stock market, the future of web3</li>
          </ul>
          <br />
          <p>my all time recs...</p>
          <ul>
            <li>
              read: <i>Kafka On the Shore</i> by Haruki Murakami
            </li>
            <li>
              listen (a song): &ldquo;Fear&rdquo; by MINO{' '}
              <a href="https://open.spotify.com/track/14k6gKt31iYXzUrsF8fyXH?si=Eelc3QI7Rn2jahVOs866FA" target="_blank" rel="noreferrer">
                (listen here)
              </a>
            </li>
            <li>
              listen (an album): <i>I Am The Elephante</i> by Elephante{' '}
              <a href="https://open.spotify.com/album/5a0tfBvMpXErrPwGqtT1QD?si=ZN09y946RI-4Q-TOKzZHhg" target="_blank" rel="noreferrer">
                (listen here)
              </a>
            </li>
            <li>
              listen (an artist): WOODZ{' '}
              <a href="https://open.spotify.com/artist/6y9nlaoynxSvoTGY09Vdcy?si=sReSySpWRuSXVm6I4H5zeg" target="_blank" rel="noreferrer">
                (listen here)
              </a>
            </li>
            <li>
              watch: <i>New Journey to the West</i>, a South Korean reality show
            </li>
          </ul>
        </Grid>
        <Grid item xs={3} />
      </Grid>
    </div>
  );
}
