import React from 'react';
import { Typography, Paper, Box, Grid, Card, CardContent } from '@mui/material';

const highlights = [
  {
    title: 'State-of-the-Art Infrastructure',
    description: 'Modern labs, smart classrooms, and well-equipped workshops to enhance your learning experience.',
  },
  {
    title: 'Experienced Faculty',
    description: 'Dedicated professors and industry experts committed to student success.',
  },
  {
    title: 'Industry Collaborations',
    description: 'Strong ties with leading companies for internships, projects, and placements.',
  },
  {
    title: 'Research & Innovation',
    description: 'Encouraging innovative projects and research activities to foster creativity.',
  },
  {
    title: 'Vibrant Campus Life',
    description: 'Clubs, sports, and cultural events to ensure holistic development.',
  },
];

const Home = () => (
  <Paper elevation={3} sx={{ p: 4, maxWidth: 1200, mx: "auto", mt: 4 }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" }, // stack on mobile, side-by-side on desktop
          alignItems: "center",
          justifyContent: "space-between",
          gap: 4,
        }}
      >
        {/* Left side — content */}
        <Box sx={{ flex: 1 }}>
          <Typography variant="h4" gutterBottom>
            Welcome to DY Patil College of Engineering & Technology - Kolhapur
          </Typography>
          <Typography variant="body1" paragraph>
            DYPCET is a premier engineering college committed to excellence in education and research.
            We offer quality education in various engineering disciplines with state-of-the-art
            infrastructure and experienced faculty.
          </Typography>
          <Typography variant="body1">
            Our mission is to nurture innovation, leadership, and technical expertise among students,
            preparing them for global challenges in the engineering industry.
          </Typography>
        </Box>

        {/* Right side — image */}
        <Box
          component="img"
          sx={{
            width: { xs: "100%", md: 400 },
            height: "auto",
            borderRadius: 2,
            boxShadow: 3,
          }}
          alt="DYPCET Logo"
          src="/logo.jpg"
        />
      </Box>
    <Typography variant="h5" sx={{ mt: 5, mb: 3 }}>
      Why Choose DYPCET?
    </Typography>

    <Grid container spacing={3}>
      {highlights.map((item, index) => (
        <Grid item xs={12} sm={6} key={index}>
          <Card
            elevation={4}
            sx={{
              height: '100%',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease, background-color 0.3s ease, color 0.3s ease',
              cursor: 'pointer',
              color: 'text.primary',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 8px 20px rgba(0, 51, 102, 0.8)', // stronger blue shadow
                backgroundColor: '#003366', // navy blue background
                color: '#ffffff', // white text
              },
              '&:hover .MuiTypography-root': {
                color: '#ffffff', // make sure all Typography inside changes color
              },
            }}
          >
            <CardContent>
              <Typography
                variant="h6"
                gutterBottom
                sx={{
                  p: 1,
                  borderRadius: 1,
                  // border removed
                }}
              >
                {item.title}
              </Typography>
              <Typography variant="body2" color="inherit">
                {item.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Paper>
);

export default Home;
