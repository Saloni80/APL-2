import React from 'react';
import { Typography, Paper } from '@mui/material';

const Admissions = () => (
  <Paper elevation={3} sx={{ p: 4 }}>
    <Typography variant="h4" gutterBottom>Admissions</Typography>
    <Typography variant="body1" paragraph>
      Admissions to DYPCET Kolhapur are open for various undergraduate and postgraduate engineering programs.
    </Typography>
    <Typography variant="body1" paragraph>
      Please visit the official website or contact the admissions office for eligibility criteria and application deadlines.
    </Typography>
  </Paper>
);

export default Admissions;
