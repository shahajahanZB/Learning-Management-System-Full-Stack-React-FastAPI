import React from 'react';
import { Box } from '@mui/material';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Divider,
  AppBar,
  Button
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Payment as PaymentIcon,
  Hotel as HotelIcon,
  Quiz as QuizIcon,
  Logout as LogoutIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const studentMenuItems = [
  { text: 'Profile', icon: <PeopleIcon />, path: '/' },
  { text: 'Timetable', icon: <SchoolIcon />, path: '/timetable' },
  { text: 'Attendance', icon: <PaymentIcon />, path: '/attendance' },
  { text: 'Exams', icon: <QuizIcon />, path: '/exams' },
  { text: 'Results', icon: <DashboardIcon />, path: '/results' },
  { text: 'Support', icon: <DashboardIcon />, path: '/support' },
];

const defaultMenuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
  { text: 'Students', icon: <PeopleIcon />, path: '/students' },
  { text: 'Admissions', icon: <SchoolIcon />, path: '/admissions' },
  { text: 'Fees', icon: <PaymentIcon />, path: '/fees' },
  { text: 'Hostel', icon: <HotelIcon />, path: '/hostel' },
  { text: 'Examinations', icon: <QuizIcon />, path: '/examinations' },
];

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const role = localStorage.getItem('role');

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.reload();
  };

  return (
    <>
      {(role === 'student') ? (
        <Box sx={{ width: drawerWidth, bgcolor: '#1976d2', color: '#fff', p: 2, position: 'fixed', top: 0, left: 0, zIndex: (theme) => theme.zIndex.drawer + 2 }}>
          <Typography variant="h6" noWrap component="div">
            Student Dashboard
          </Typography>
        </Box>
      ) : (
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
          <Toolbar>
            <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
              Smart College ERP
            </Typography>
            <Button color="inherit" onClick={handleLogout} startIcon={<LogoutIcon />}>
              Logout
            </Button>
          </Toolbar>
        </AppBar>
      )}
      
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Divider />
        <List>
          {(role === 'student' ? studentMenuItems : defaultMenuItems).map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                selected={location.pathname === item.path}
                onClick={() => navigate(item.path)}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}

export default Navigation;
