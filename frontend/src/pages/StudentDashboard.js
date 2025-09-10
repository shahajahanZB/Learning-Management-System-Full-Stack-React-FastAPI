import React from 'react';
import { Box, Paper, Typography, Tabs, Tab, Container } from '@mui/material';

function StudentDashboard() {
  const [tab, setTab] = React.useState(0);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4 }}>
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Student Dashboard
          </Typography>
          <Tabs value={tab} onChange={handleTabChange} centered>
            <Tab label="Profile" />
            <Tab label="Timetable" />
            <Tab label="Attendance" />
            <Tab label="Exams" />
            <Tab label="Results" />
            <Tab label="Support" />
          </Tabs>
          <Box sx={{ mt: 3 }}>
            {tab === 0 && (
              <Typography>Profile section (student info goes here)</Typography>
            )}
            {tab === 1 && (
              <Typography>Class Timetable (calendar view coming soon)</Typography>
            )}
            {tab === 2 && (
              <Typography>Attendance section</Typography>
            )}
            {tab === 3 && (
              <Typography>Exams section</Typography>
            )}
            {tab === 4 && (
              <Typography>Results section</Typography>
            )}
            {tab === 5 && (
              <Typography>Support section</Typography>
            )}
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

export default StudentDashboard;
