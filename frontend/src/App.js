import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';

import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import StudentDashboard from './pages/StudentDashboard';
import Admissions from './pages/Admissions';
import Fees from './pages/Fees';
import Hostel from './pages/Hostel';
import Examinations from './pages/Examinations';
import AIAssistant from './components/AIAssistant';
import Login from './pages/Login';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = React.useState(
    localStorage.getItem('token') !== null
  );

  // Check role for dashboard routing
  const role = localStorage.getItem('role');
  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login onLogin={setIsAuthenticated} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Box sx={{ display: 'flex' }}>
          <Navigation />
          <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
            <Routes>
              {role === 'student' ? (
                <Route path="/" element={<StudentDashboard />} />
              ) : (
                <Route path="/" element={<Dashboard />} />
              )}
              <Route path="/students" element={<Students />} />
              <Route path="/admissions" element={<Admissions />} />
              <Route path="/fees" element={<Fees />} />
              <Route path="/hostel" element={<Hostel />} />
              <Route path="/examinations" element={<Examinations />} />
            </Routes>
          </Box>
          <AIAssistant />
        </Box>
      </Router>
    </ThemeProvider>
  );
}

export default App;
