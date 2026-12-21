import { useState } from 'react';
import { Container, Typography, TextField, Button, Stack, Paper, Snackbar, Alert, Grid } from '@mui/material';
import EmailIcon from '@mui/icons-material/Email';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) next.message = 'Write at least 10 characters.';
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <Grid container spacing={6}>
        <Grid item xs={12} md={5}>
          <Typography variant="h2" gutterBottom>Contact</Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>Have a question or an idea? Send a message.</Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <EmailIcon color="primary" />
            <Typography>hello@toyverse.local</Typography>
          </Stack>
        </Grid>
        <Grid item xs={12} md={7}>
          <Paper variant="outlined" sx={{ p: 4 }}>
            <form onSubmit={submit} noValidate>
              <Stack spacing={3}>
                <TextField label="Name" name="name" value={form.name} onChange={change} error={!!errors.name} helperText={errors.name} />
                <TextField label="Email" name="email" type="email" value={form.email} onChange={change} error={!!errors.email} helperText={errors.email} />
                <TextField label="Message" name="message" multiline rows={5} value={form.message} onChange={change} error={!!errors.message} helperText={errors.message} />
                <Button type="submit" variant="contained" size="large" sx={{ alignSelf: 'flex-start' }}>Send message</Button>
              </Stack>
            </form>
          </Paper>
        </Grid>
      </Grid>
      <Snackbar open={sent} autoHideDuration={4000} onClose={() => setSent(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity="success" onClose={() => setSent(false)}>Message sent. Thank you!</Alert>
      </Snackbar>
    </Container>
  );
}
