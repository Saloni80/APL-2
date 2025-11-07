import React from 'react';
import { Typography, Paper, Grid, Card, CardMedia, CardContent } from '@mui/material';


const activities = [
  {
    title: 'Technical Workshops',
    description: 'Hands-on workshops on latest technologies and tools to boost your skills.',
    img: '/images/workshop.jpg',  // Replace with actual image paths
  },
  {
    title: 'Cultural Events',
    description: 'Festivals, dance, drama, and music that bring life and energy to the campus.',
    img: '/images/cultural.jpg',
  },
  {
    title: 'Sports & Fitness',
    description: 'A wide range of sports facilities promoting health and teamwork.',
    img: '/images/sports.jpg',
  },
  {
    title: 'Activities',
    description: 'Opportunities to work on various activites',
    img: '/images/projects.jpg',
  },
];

const About = () => (
  <Paper elevation={3} sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
    <Typography variant="h4" gutterBottom>About DYPCET</Typography>
    <Typography variant="body1" paragraph>
      DY Patil College of Engineering & Technology, Kolhapur, is part of the prestigious DY Patil Group.
      Founded with the vision of creating competent professionals, we emphasize innovation, research, and holistic development.
    </Typography>

    <Typography variant="h5" sx={{ mt: 5, mb: 3 }}>
      Campus Activities
    </Typography>

    <Grid container spacing={3}>
      {activities.map((activity, index) => (
        <Grid item xs={12} sm={6} md={3} key={index}>
          <Card
            sx={{
              height: '100%',
              cursor: 'pointer',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&:hover': {
                transform: 'scale(1.05)',
                boxShadow: '0 8px 20px rgba(0, 51, 102, 0.8)',
              },
            }}
            elevation={4}
          >
            <CardMedia
              component="img"
              height="240"
              image={activity.img}
              alt={activity.title}
              sx={{ objectFit: 'cover' }}
            />
            <CardContent>
              <Typography variant="h6" gutterBottom>{activity.title}</Typography>
              <Typography variant="body2" color="text.secondary">{activity.description}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </Paper>
);

export default About;
