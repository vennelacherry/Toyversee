import { useState } from 'react';
import { Link as RouterLink, NavLink, Outlet } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Box, Container, IconButton,
  Drawer, List, ListItemButton, ListItemText, Stack,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import PublicIcon from '@mui/icons-material/Public';

export const pages = [
  { label: 'Home', to: '/' },
  { label: 'Explore', to: '/explore' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Layout() {
  const [open, setOpen] = useState(false);

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AppBar position="sticky" elevation={0} sx={{ bgcolor: 'text.primary' }}>
        <Toolbar sx={{ maxWidth: 1200, width: '100%', mx: 'auto' }}>
          <Stack direction="row" alignItems="center" spacing={1} component={RouterLink} to="/" sx={{ color: 'inherit', textDecoration: 'none', flexGrow: 1 }}>
            <PublicIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h6">Toyverse</Typography>
          </Stack>

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {pages.map((p) => (
              <Button
                key={p.to}
                component={NavLink}
                to={p.to}
                end={p.to === '/'}
                color="inherit"
                sx={{ '&.active': { bgcolor: 'primary.main' } }}
              >
                {p.label}
              </Button>
            ))}
          </Box>

          <IconButton color="inherit" aria-label="Open menu" onClick={() => setOpen(true)} sx={{ display: { md: 'none' } }}>
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 240 }}>
          {pages.map((p) => (
            <ListItemButton key={p.to} component={NavLink} to={p.to} end={p.to === '/'} onClick={() => setOpen(false)}>
              <ListItemText primary={p.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      <Box component="main" sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>

      <Box component="footer" sx={{ bgcolor: 'text.primary', color: 'rgba(255,255,255,.7)', py: 3 }}>
        <Container maxWidth="lg">
          <Typography variant="body2">© {new Date().getFullYear()} Toyverse. Built with React and Material UI.</Typography>
        </Container>
      </Box>
    </Box>
  );
}
