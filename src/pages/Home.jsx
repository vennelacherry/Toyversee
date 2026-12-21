import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Typography, Button, Stack, Grid, Paper, Card, CardMedia, CardContent, CardActionArea } from '@mui/material';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ExploreIcon from '@mui/icons-material/Explore';
import PaletteIcon from '@mui/icons-material/Palette';
import { toys, heroImage } from '../data/toys.js';

const features = [
  { icon: <ExploreIcon />, title: 'Explore toys', text: 'Search and filter plush, wooden, learning and art toys.' },
  { icon: <PaletteIcon />, title: 'Browse the gallery', text: 'See every toy in large, clear pictures.' },
  { icon: <RocketLaunchIcon />, title: 'Find the right age', text: 'Use our age guides to pick toys that fit.' },
];

export default function Home() {
  return (
    <>
      <Box sx={{ bgcolor: 'text.primary', color: '#fff', py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={5}>
              <Typography variant="h1" sx={{ fontSize: { xs: 48, md: 80 } }}>
                Your own toy universe.
              </Typography>
              <Typography sx={{ mt: 3, maxWidth: 460, fontSize: 20, color: 'rgba(255,255,255,.8)' }}>
                Toyverse is where teddy bears, wooden toys and crayons live together. Start exploring.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mt: 4 }}>
                <Button component={RouterLink} to="/explore" variant="contained" color="secondary" size="large">Explore toys</Button>
                <Button component={RouterLink} to="/gallery" variant="outlined" size="large" sx={{ color: '#fff', borderColor: 'rgba(255,255,255,.5)' }}>View gallery</Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={7}>
              <Box component="img" src={heroImage} alt="Toyverse toy collection: rocket, teddy bear, blocks, crayons and a wooden camera" sx={{ width: '100%', display: 'block', borderRadius: 3 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 10 }}>
        <Typography variant="h3" sx={{ mb: 5 }}>What you can do here</Typography>
        <Grid container spacing={3}>
          {features.map((f) => (
            <Grid item xs={12} md={4} key={f.title}>
              <Paper variant="outlined" sx={{ p: 4, height: '100%' }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>{f.icon}</Box>
                <Typography variant="h5" gutterBottom>{f.title}</Typography>
                <Typography color="text.secondary">{f.text}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Typography variant="h3" sx={{ mt: 10, mb: 4 }}>Popular toys</Typography>
        <Grid container spacing={3}>
          {toys.slice(0, 4).map((t) => (
            <Grid item xs={6} md={3} key={t.id}>
              <Card variant="outlined">
                <CardActionArea component={RouterLink} to="/explore">
                  <CardMedia component="img" image={t.image} alt={t.name} sx={{ aspectRatio: '1 / 1', objectFit: 'cover' }} />
                  <CardContent><Typography variant="h6">{t.name}</Typography></CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </>
  );
}
