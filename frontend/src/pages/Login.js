import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  Stack,
  ButtonGroup
} from '@mui/material';

function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [role, setRole] = useState('student');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password
        })
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('role', role);
        onLogin(true);
      } else {
        setError('Invalid credentials. Try username: admin, password: admin123');
      }
    } catch (err) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const handleRoleClick = (selectedRole) => {
    setRole(selectedRole);
  };

  return (
    <Container component="main" maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Typography component="h1" variant="h4" sx={{ mb: 1, fontWeight: 'bold', color: 'primary.main' }}>
            Smart College ERP
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign in to continue
          </Typography>

          {error && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="username"
              label="Username"
              name="username"
              autoComplete="username"
              autoFocus
              value={credentials.username}
              onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, py: 1.5 }}
              disabled={loading}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>

            {/* Role Selection at Bottom */}
            <Box sx={{ mt: 3, mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, textAlign: 'center' }}>
                Select your role:
              </Typography>
              <Stack spacing={1}>
                <ButtonGroup fullWidth variant="outlined" size="small">
                  <Button
                    onClick={() => handleRoleClick('student')}
                    variant={role === 'student' ? 'contained' : 'outlined'}
                    sx={{ 
                      textTransform: 'lowercase',
                      fontSize: '0.875rem',
                      py: 0.5
                    }}
                  >
                    student
                  </Button>
                  <Button
                    onClick={() => handleRoleClick('professor')}
                    variant={role === 'professor' ? 'contained' : 'outlined'}
                    sx={{ 
                      textTransform: 'lowercase',
                      fontSize: '0.875rem',
                      py: 0.5
                    }}
                  >
                    professor
                  </Button>
                  <Button
                    onClick={() => handleRoleClick('admin')}
                    variant={role === 'admin' ? 'contained' : 'outlined'}
                    sx={{ 
                      textTransform: 'lowercase',
                      fontSize: '0.875rem',
                      py: 0.5
                    }}
                  >
                    admin
                  </Button>
                </ButtonGroup>
              </Stack>
            </Box>

            {/* Demo credentials info */}
            <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
              <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
                Demo credentials: Username: admin, Password: admin123
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
}

export default Login;
