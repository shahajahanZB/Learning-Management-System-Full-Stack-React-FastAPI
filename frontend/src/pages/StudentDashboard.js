import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Typography, 
  AppBar,
  Toolbar,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Avatar,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Chip,
  Divider
} from '@mui/material';
import {
  Menu as MenuIcon,
  Person as PersonIcon,
  Schedule as ScheduleIcon,
  Assessment as AssessmentIcon,
  School as SchoolIcon,
  Assignment as AssignmentIcon,
  Support as SupportIcon,
  Logout as LogoutIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon,
  CalendarMonth as CalendarIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';

const drawerWidth = 240;

function StudentDashboard({ onLogout }) {
  const [selectedTab, setSelectedTab] = useState('profile');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [profileData] = useState({
    id: 12345,
    name: "John Smith",
    email: "john.smith@college.edu", 
    phone: "+1 (555) 123-4567",
    course: "Computer Science Engineering",
    semester: 6,
    year: "3rd Year",
    rollNumber: "CS2021001",
    batch: "2021-2025",
    address: "123 Main St, City, State 12345",
    guardianName: "Robert Smith",
    guardianPhone: "+1 (555) 987-6543",
    dateOfBirth: "2002-05-15",
    bloodGroup: "O+",
    profilePicture: "/api/placeholder/150/150"
  });

  const [attendanceData] = useState([
    { subject: "Data Structures", attended: 42, total: 50, percentage: 84 },
    { subject: "Database Management", attended: 38, total: 45, percentage: 84.4 },
    { subject: "Computer Networks", attended: 40, total: 48, percentage: 83.3 },
    { subject: "Software Engineering", attended: 35, total: 42, percentage: 83.3 },
    { subject: "Operating Systems", attended: 44, total: 50, percentage: 88 },
    { subject: "Web Development", attended: 32, total: 40, percentage: 80 }
  ]);

  const [timetableData] = useState([
    { day: "Monday", time: "9:00-10:00", subject: "Data Structures", room: "CS-101", faculty: "Dr. Smith" },
    { day: "Monday", time: "10:00-11:00", subject: "Database Management", room: "CS-102", faculty: "Prof. Johnson" },
    { day: "Monday", time: "11:15-12:15", subject: "Computer Networks", room: "CS-103", faculty: "Dr. Brown" },
    { day: "Tuesday", time: "9:00-10:00", subject: "Software Engineering", room: "CS-104", faculty: "Prof. Davis" },
    { day: "Tuesday", time: "10:00-11:00", subject: "Operating Systems", room: "CS-105", faculty: "Dr. Wilson" },
    { day: "Tuesday", time: "11:15-12:15", subject: "Web Development Lab", room: "CS-Lab1", faculty: "Prof. Taylor" }
  ]);

  const [examData] = useState([
    { subject: "Data Structures", date: "2024-12-20", time: "10:00 AM", room: "Hall A", type: "Mid-term", status: "Upcoming" },
    { subject: "Database Management", date: "2024-12-22", time: "2:00 PM", room: "Hall B", type: "Mid-term", status: "Upcoming" },
    { subject: "Computer Networks", date: "2024-12-24", time: "10:00 AM", room: "Hall C", type: "Mid-term", status: "Upcoming" },
    { subject: "Software Engineering", date: "2024-11-15", time: "10:00 AM", room: "Hall A", type: "Assignment", status: "Completed" },
    { subject: "Operating Systems", date: "2024-11-18", time: "2:00 PM", room: "Hall B", type: "Quiz", status: "Completed" }
  ]);

  const [resultsData] = useState([
    { semester: 5, subject: "Algorithm Analysis", credits: 4, grade: "A", points: 9.0 },
    { semester: 5, subject: "Computer Graphics", credits: 3, grade: "A-", points: 8.5 },
    { semester: 5, subject: "Machine Learning", credits: 4, grade: "B+", points: 8.0 },
    { semester: 5, subject: "Software Testing", credits: 3, grade: "A", points: 9.0 },
    { semester: 4, subject: "Data Structures", credits: 4, grade: "A+", points: 10.0 },
    { semester: 4, subject: "Database Systems", credits: 4, grade: "A", points: 9.0 },
    { semester: 4, subject: "Computer Networks", credits: 3, grade: "B+", points: 8.0 }
  ]);

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: <PersonIcon /> },
    { id: 'timetable', label: 'Timetable', icon: <ScheduleIcon /> },
    { id: 'attendance', label: 'Attendance', icon: <AssessmentIcon /> },
    { id: 'exams', label: 'Exams', icon: <SchoolIcon /> },
    { id: 'results', label: 'Results', icon: <AssignmentIcon /> },
    { id: 'support', label: 'Support', icon: <SupportIcon /> }
  ];

  const calculateCGPA = () => {
    const totalPoints = resultsData.reduce((sum, result) => sum + (result.points * result.credits), 0);
    const totalCredits = resultsData.reduce((sum, result) => sum + result.credits, 0);
    return (totalPoints / totalCredits).toFixed(2);
  };

  const calculateOverallAttendance = () => {
    const totalAttended = attendanceData.reduce((sum, item) => sum + item.attended, 0);
    const totalClasses = attendanceData.reduce((sum, item) => sum + item.total, 0);
    return ((totalAttended / totalClasses) * 100).toFixed(1);
  };

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    onLogout(false);
  };

  const drawer = (
    <div>
      <Box sx={{ p: 2, textAlign: 'center' }}>
        <Avatar
          sx={{ width: 80, height: 80, mx: 'auto', mb: 1 }}
          src={profileData.profilePicture}
        >
          {profileData.name.split(' ').map(n => n[0]).join('')}
        </Avatar>
        <Typography variant="h6">{profileData.name}</Typography>
        <Typography variant="body2" color="text.secondary">
          {profileData.rollNumber}
        </Typography>
      </Box>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem 
            button 
            key={item.id}
            selected={selectedTab === item.id}
            onClick={() => setSelectedTab(item.id)}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>
            <ListItemText primary={item.label} />
          </ListItem>
        ))}
      </List>
    </div>
  );

  const renderContent = () => {
    switch (selectedTab) {
      case 'profile':
        return (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Personal Information</Typography>
                  <List>
                    <ListItem>
                      <ListItemIcon><EmailIcon /></ListItemIcon>
                      <ListItemText primary="Email" secondary={profileData.email} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><PhoneIcon /></ListItemIcon>
                      <ListItemText primary="Phone" secondary={profileData.phone} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><LocationIcon /></ListItemIcon>
                      <ListItemText primary="Address" secondary={profileData.address} />
                    </ListItem>
                    <ListItem>
                      <ListItemIcon><CalendarIcon /></ListItemIcon>
                      <ListItemText primary="Date of Birth" secondary={profileData.dateOfBirth} />
                    </ListItem>
                  </List>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>Academic Information</Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Course</Typography>
                      <Typography variant="body1">{profileData.course}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Semester</Typography>
                      <Typography variant="body1">{profileData.semester}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">Batch</Typography>
                      <Typography variant="body1">{profileData.batch}</Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">CGPA</Typography>
                      <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                        {calculateCGPA()}
                      </Typography>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        );
      
      case 'timetable':
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Class Timetable</Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Day</strong></TableCell>
                    <TableCell><strong>Time</strong></TableCell>
                    <TableCell><strong>Subject</strong></TableCell>
                    <TableCell><strong>Room</strong></TableCell>
                    <TableCell><strong>Faculty</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {timetableData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.day}</TableCell>
                      <TableCell>{item.time}</TableCell>
                      <TableCell>{item.subject}</TableCell>
                      <TableCell>{item.room}</TableCell>
                      <TableCell>{item.faculty}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      
      case 'attendance':
        return (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="primary.main" sx={{ fontWeight: 'bold' }}>
                      {calculateOverallAttendance()}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Overall Attendance
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold' }}>
                      {attendanceData.filter(item => item.percentage >= 75).length}/{attendanceData.length}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Subjects Above 75%
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>Subject-wise Attendance</Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Subject</strong></TableCell>
                        <TableCell><strong>Attended</strong></TableCell>
                        <TableCell><strong>Total</strong></TableCell>
                        <TableCell><strong>Percentage</strong></TableCell>
                        <TableCell><strong>Progress</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {attendanceData.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{item.subject}</TableCell>
                          <TableCell>{item.attended}</TableCell>
                          <TableCell>{item.total}</TableCell>
                          <TableCell>
                            <Chip 
                              label={`${item.percentage}%`}
                              color={item.percentage >= 75 ? 'success' : 'error'}
                              size="small"
                            />
                          </TableCell>
                          <TableCell sx={{ width: 150 }}>
                            <LinearProgress 
                              variant="determinate" 
                              value={item.percentage} 
                              color={item.percentage >= 75 ? 'success' : 'error'}
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
        );
      
      case 'exams':
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Examination Schedule</Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Subject</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Time</strong></TableCell>
                    <TableCell><strong>Room</strong></TableCell>
                    <TableCell><strong>Type</strong></TableCell>
                    <TableCell><strong>Status</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {examData.map((exam, index) => (
                    <TableRow key={index}>
                      <TableCell>{exam.subject}</TableCell>
                      <TableCell>{exam.date}</TableCell>
                      <TableCell>{exam.time}</TableCell>
                      <TableCell>{exam.room}</TableCell>
                      <TableCell>{exam.type}</TableCell>
                      <TableCell>
                        <Chip 
                          label={exam.status}
                          color={exam.status === 'Completed' ? 'success' : 'warning'}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      
      case 'results':
        return (
          <Box>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" color="primary.main" sx={{ fontWeight: 'bold' }}>
                      {calculateCGPA()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Current CGPA
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <TrendingUpIcon color="success" sx={{ fontSize: 40 }} />
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      Academic Performance: Excellent
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>Academic Results</Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Semester</strong></TableCell>
                        <TableCell><strong>Subject</strong></TableCell>
                        <TableCell><strong>Credits</strong></TableCell>
                        <TableCell><strong>Grade</strong></TableCell>
                        <TableCell><strong>Grade Points</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {resultsData.map((result, index) => (
                        <TableRow key={index}>
                          <TableCell>{result.semester}</TableCell>
                          <TableCell>{result.subject}</TableCell>
                          <TableCell>{result.credits}</TableCell>
                          <TableCell>
                            <Chip 
                              label={result.grade}
                              color="primary"
                              size="small"
                            />
                          </TableCell>
                          <TableCell>{result.points}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          </Box>
        );
      
      case 'support':
        return (
          <Box>
            <Typography variant="h6" gutterBottom>Student Support</Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>Academic Support</Typography>
                    <List>
                      <ListItem>
                        <ListItemText 
                          primary="Academic Advisor" 
                          secondary="Dr. Sarah Johnson - sarah.johnson@college.edu"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Department Office" 
                          secondary="Computer Science Department - cs@college.edu"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Library Services" 
                          secondary="library@college.edu - +1 (555) 111-2222"
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
              <Grid item xs={12} md={6}>
                <Card>
                  <CardContent>
                    <Typography variant="h6" gutterBottom>Student Services</Typography>
                    <List>
                      <ListItem>
                        <ListItemText 
                          primary="Student Affairs" 
                          secondary="studentaffairs@college.edu - +1 (555) 333-4444"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Counseling Center" 
                          secondary="counseling@college.edu - +1 (555) 555-6666"
                        />
                      </ListItem>
                      <ListItem>
                        <ListItemText 
                          primary="Technical Support" 
                          secondary="it-support@college.edu - +1 (555) 777-8888"
                        />
                      </ListItem>
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          </Box>
        );
      
      default:
        return <Typography>Select a tab from the sidebar</Typography>;
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <Typography>Loading student dashboard...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Student Dashboard
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {renderContent()}
      </Box>
    </Box>
  );
}

export default StudentDashboard;
