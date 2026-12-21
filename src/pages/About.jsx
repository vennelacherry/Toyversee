import { Container, Typography, Grid, Paper, Stepper, Step, StepLabel, StepContent, Box, Avatar, Stack } from '@mui/material';
import { guides } from '../data/toys.js';

const timeline = [
  { label: 'The first sketch', text: 'Toyverse began with a single teddy bear on a shelf.' },
  { label: 'Adding more toys', text: 'Blocks, crayons and wooden toys followed, one at a time.' },
  { label: 'Opening the gallery', text: 'Every toy got a picture and a place in the gallery.' },
  { label: 'Today', text: 'A growing toy collection that is easy to explore.' },
];
const stats = [['8', 'Toys'], ['2', 'Age guides'], ['5', 'Pages']];

export default function About() {
  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <Typography variant="h2" gutterBottom>About Toyverse</Typography>
          <Typography color="text.secondary" sx={{ fontSize: 18, maxWidth: 520 }}>
            Toyverse is a personal space for the toys you love. It is built with React and Material UI,
            and runs on your own computer.
          </Typography>
          <Stack direction="row" spacing={2} sx={{ mt: 4 }}>
            {stats.map(([n, l]) => (
              <Paper key={l} variant="outlined" sx={{ p: 2, minWidth: 90, textAlign: 'center' }}>
                <Typography variant="h4" color="primary">{n}</Typography>
                <Typography variant="body2" color="text.secondary">{l}</Typography>
              </Paper>
            ))}
          </Stack>
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mt: 4 }}>
            <Avatar sx={{ bgcolor: 'primary.main', width: 48, height: 48 }}>M</Avatar>
            <Typography>Made by the Toyverse owner</Typography>
          </Stack>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 4 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>Our story</Typography>
            <Stepper orientation="vertical" activeStep={timeline.length}>
              {timeline.map((s) => (
                <Step key={s.label} expanded>
                  <StepLabel>{s.label}</StepLabel>
                  <StepContent><Box><Typography color="text.secondary">{s.text}</Typography></Box></StepContent>
                </Step>
              ))}
            </Stepper>
          </Paper>
        </Grid>
      </Grid>

      <Typography variant="h3" sx={{ mt: 10, mb: 4 }}>Age guides</Typography>
      <Grid container spacing={3}>
        {guides.map((g) => (
          <Grid item xs={12} sm={6} md={4} key={g.title}>
            <Paper variant="outlined" sx={{ p: 2 }}>
              <Box component="img" src={g.image} alt={g.title} sx={{ width: '100%', borderRadius: 1, display: 'block' }} />
              <Typography variant="h6" sx={{ mt: 2 }}>{g.title}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
