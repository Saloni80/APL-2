import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import Admissions from './pages/Admissions';
import Contact from './pages/Contact';
import Academics from './pages/Academics';
import ExamCell from './pages/ExamCell';
import Research from './pages/Research';
import Department from './pages/Department';
import CampusLife from './pages/CampusLife';
import Facilities from './pages/Facilities';
import Placement from './pages/Placement';
import Career from './pages/Career';

import logo from './assets/dypcet-logo.png'; // Make sure this path and file exist

import { Box, Typography } from '@mui/material';

function App() {
  return (
    <Router>
      <Box sx={{ bgcolor: '#003366', color: 'white', px: 3, py: 2 }}>
        <Box
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="DYPCET Logo"
            sx={{ height: 60, width: 'auto' }}
          />
          <Typography
            variant="h5"
            component="h1"
            sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}
          >
            DY Patil College of Engineering & Technology - Kolhapur
             
          </Typography>
        </Box>

        <Box
          component="nav"
          sx={{
            maxWidth: 1200,
            mx: 'auto',
            mt: 2,
            display: 'flex',
            gap: 3,
          }}
        >
          {['/', '/about','/academics','/examcell','/research','/department','/courses', '/admissions','/campuslife','/facilities','/placement','/career', '/contact'].map((path, idx) => {
            const label = ['Home', 'About','Academics','Exam Cell','Research','Department','Courses', 'Admissions','Campus life','Facilities','Placement','Career', 'Contact'][idx];
            return (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                style={({ isActive }) => ({
                  color: 'white',
                  textDecoration: 'none',
                  fontWeight: 500,
                  fontSize: '1.1rem',
                  padding: '1px 3px',
                  borderRadius: 4,
                  
                })}
              >
                {label}
              </NavLink>
            );
          })}
        </Box>
      </Box>

      <Box component="main" sx={{ maxWidth: 1200, mx: 'auto', p: 3 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/academics" element={<Academics />} />
          <Route path="/examcell" element={<ExamCell />} />
          <Route path="/research" element={<Research />} />
          <Route path="/department" element={<Department />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/campuslife" element={<CampusLife />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          
        </Routes>
      </Box>

      <Box
        component="footer"
        sx={{
          bgcolor: '#003366',
          color: 'white',
          textAlign: 'center',
          py: 2,
          mt: 5,
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} DYPCET Kolhapur. All rights reserved.
        </Typography>
      </Box>
    </Router>
  );
}

export default App;
