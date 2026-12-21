import { useState } from 'react';
import {
  Container, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button,
  Chip, TextField, InputAdornment, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Box,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import { toys, categories } from '../data/toys.js';

export default function Explore() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);

  const shown = toys.filter(
    (t) => (category === 'All' || t.category === category) && t.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h2" gutterBottom>Explore toys</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Search by name or filter by category.</Typography>

      <TextField
        fullWidth
        placeholder="Search toys"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
        sx={{ mb: 2, bgcolor: 'background.paper' }}
      />
      <Stack direction="row" spacing={1} sx={{ mb: 4, flexWrap: 'wrap', rowGap: 1 }}>
        {categories.map((c) => (
          <Chip key={c} label={c} color={c === category ? 'primary' : 'default'} onClick={() => setCategory(c)} />
        ))}
      </Stack>

      {shown.length === 0 && <Typography>No toys match. Try a different name or category.</Typography>}

      <Grid container spacing={3}>
        {shown.map((t) => (
          <Grid item xs={12} sm={6} md={4} key={t.id}>
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardMedia component="img" image={t.image} alt={t.name} sx={{ aspectRatio: '4 / 3', objectFit: 'cover' }} />
              <CardContent sx={{ flexGrow: 1 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="h5">{t.name}</Typography>
                  <Chip size="small" label={t.category} />
                </Stack>
                <Typography color="text.secondary">{t.text}</Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button onClick={() => setSelected(t)}>View</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={Boolean(selected)} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        {selected && (
          <>
            <Box component="img" src={selected.image} alt={selected.name} sx={{ width: '100%', maxHeight: 420, objectFit: 'cover' }} />
            <DialogTitle>{selected.name}</DialogTitle>
            <DialogContent><Typography>{selected.text}</Typography></DialogContent>
            <DialogActions><Button onClick={() => setSelected(null)}>Close</Button></DialogActions>
          </>
        )}
      </Dialog>
    </Container>
  );
}
