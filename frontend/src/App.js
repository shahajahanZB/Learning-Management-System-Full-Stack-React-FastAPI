import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Navigation from './components/Navigation';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Admissions from './pages/Admissions';
import Fees from './pages/Fees';
import Hostel from './pages/Hostel';
import Examinations from './pages/Examinations';
import StudentDashboard from './pages/StudentDashboard';
import Login from './pages/Login';
import AIAssistant from './components/AIAssistant';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    if (token && role) {
      setIsAuthenticated(true);
      setUserRole(role);
    }
    setLoading(false);
  }, []);

  const handleLogin = (authStatus) => {
    setIsAuthenticated(authStatus);
    if (authStatus) {
      const role = localStorage.getItem('role');
      setUserRole(role);
    }
  };

  const handleLogout = (authStatus) => {
    setIsAuthenticated(authStatus);
    setUserRole('');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!isAuthenticated) {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Login onLogin={handleLogin} />
      </ThemeProvider>
    );
  }

  // Student Dashboard Route
  if (userRole === 'student') {
    return (
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <StudentDashboard onLogout={handleLogout} />
        <AIAssistant />
      </ThemeProvider>
    );
  }

  // Admin/Professor Dashboard Routes
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Navigation onLogout={handleLogout} />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/hostel" element={<Hostel />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <AIAssistant />
      </Router>
    </ThemeProvider>
  );
}

export default App;
