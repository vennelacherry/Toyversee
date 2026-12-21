import { createTheme } from '@mui/material/styles';

// Palette: Ink #1D1B3A, Plum #6C4DF6, Mint #3DDBB0, Sun #FFC857, Mist #F6F4FF
const theme = createTheme({
  palette: {
    primary: { main: '#6C4DF6' },
    secondary: { main: '#3DDBB0', contrastText: '#1D1B3A' },
    warning: { main: '#FFC857' },
    text: { primary: '#1D1B3A', secondary: '#4F4D6E' },
    background: { default: '#F6F4FF', paper: '#FFFFFF' },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: '"Figtree", system-ui, sans-serif',
    h1: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.02 },
    h2: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 800, letterSpacing: '-0.02em' },
    h3: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700 },
    h5: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700 },
    h6: { fontFamily: '"Bricolage Grotesque", sans-serif', fontWeight: 700 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 999, padding: '10px 24px' } } },
  },
});

export default theme;
