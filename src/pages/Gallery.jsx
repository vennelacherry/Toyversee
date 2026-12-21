import { useState } from 'react';
import { Container, Typography, ImageList, ImageListItem, ImageListItemBar, Dialog, Box, IconButton, useMediaQuery } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { toys } from '../data/toys.js';

export default function Gallery() {
  const [active, setActive] = useState(null);
  const cols = useMediaQuery('(max-width:600px)') ? 2 : 4;

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Typography variant="h2" gutterBottom>Gallery</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>Select a picture to see it larger.</Typography>

      <ImageList cols={cols} gap={12}>
        {toys.map((t) => (
          <ImageListItem key={t.id} onClick={() => setActive(t)} sx={{ cursor: 'pointer', borderRadius: 2, overflow: 'hidden' }}>
            <img src={t.image} alt={t.name} loading="lazy" style={{ aspectRatio: '1 / 1', objectFit: 'cover' }} />
            <ImageListItemBar title={t.name} sx={{ background: 'rgba(29,27,58,.65)' }} />
          </ImageListItem>
        ))}
      </ImageList>

      <Dialog open={Boolean(active)} onClose={() => setActive(null)} fullWidth maxWidth="md">
        {active && (
          <Box sx={{ position: 'relative', bgcolor: '#000' }}>
            <IconButton aria-label="Close" onClick={() => setActive(null)} sx={{ position: 'absolute', top: 8, right: 8, color: '#fff', bgcolor: 'rgba(0,0,0,.4)' }}>
              <CloseIcon />
            </IconButton>
            <Box component="img" src={active.image} alt={active.name} sx={{ width: '100%', maxHeight: '80vh', objectFit: 'contain', display: 'block' }} />
            <Typography variant="h6" sx={{ color: '#fff', p: 2 }}>{active.name}</Typography>
          </Box>
        )}
      </Dialog>
    </Container>
  );
}
