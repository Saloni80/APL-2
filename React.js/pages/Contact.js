import React, { useState } from 'react';
import { Typography, Paper, TextField, Button, Box } from '@mui/material';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Paper elevation={3} sx={{ p: 4, maxWidth: 600 }}>
      <Typography variant="h4" gutterBottom>Contact Us</Typography>
      {!submitted ? (
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            fullWidth
            required
            multiline
            rows={4}
            margin="normal"
          />
          <Button variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
            Send
          </Button>
        </Box>
      ) : (
        <Typography variant="h6" color="success.main">
          Thank you for reaching out! We will get back to you soon.
        </Typography>
      )}
    </Paper>
  );
};


export default Contact;
