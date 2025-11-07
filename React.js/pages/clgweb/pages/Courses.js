import React from 'react';
import { Typography, Grid, Card, CardContent, CardHeader } from '@mui/material';

const courses = [
  { title: 'Computer Engineering', description: 'Focus on software, hardware, and networking technologies.' },
  { title: 'Mechanical Engineering', description: 'Design, manufacture, and maintain mechanical systems.' },
  { title: 'Civil Engineering', description: 'Plan and build infrastructure projects like roads and buildings.' },
  { title: 'Electronics & Telecommunication Engineering', description: 'Work with electronic devices and communication systems.' },
  { title: 'Information Technology', description: 'Manage information systems and software development.' },
];

const Courses = () => (
  <>
    <Typography variant="h4" gutterBottom>Courses Offered</Typography>
    <Grid container spacing={3}>
      {courses.map((course, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card
            elevation={4}
            sx={{
              height: '100%',
              border: 'none', // remove border
              transition: 'transform 0.3s ease, background-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer',
              color: 'text.primary',
              '&:hover': {
                transform: 'scale(1.05)',
                backgroundColor: '#003366', // navy blue
                color: '#fff', // white text
                boxShadow: '0 8px 20px rgba(0, 51, 102, 0.8)', // blue shadow
              },
              '&:hover .MuiCardHeader-title, &:hover .MuiTypography-body2': {
                color: '#fff', // make sure text inside also white on hover
              },
            }}
          >
            <CardHeader title={course.title} />
            <CardContent>
              <Typography variant="body2">{course.description}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  </>
);

export default Courses;
