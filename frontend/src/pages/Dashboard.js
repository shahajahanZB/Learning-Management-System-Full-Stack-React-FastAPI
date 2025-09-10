import React, { useEffect, useState } from 'react';
import {
	Box, Typography, Grid, Paper, CircularProgress, Chip, Card, CardContent, Toolbar, Alert
} from '@mui/material';
import { School, Person, AttachMoney, Home, Assessment } from '@mui/icons-material';
import { apiService } from '../services/api';

function Dashboard() {
	const [stats, setStats] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

		useEffect(() => {
			apiService.getDashboardInsights()
				.then(setStats)
				.catch(() => setError('Failed to fetch dashboard insights'))
				.finally(() => setLoading(false));
		}, []);

	const statCards = [
		{
			title: 'Students',
			value: stats?.students,
			icon: <Person fontSize="large" color="primary" />,
			color: 'primary'
		},
		{
			title: 'Admissions',
			value: stats?.admissions,
			icon: <School fontSize="large" color="secondary" />,
			color: 'secondary'
		},
		{
			title: 'Fees Collected',
			value: `₹${stats?.fees_collected}`,
			icon: <AttachMoney fontSize="large" color="success" />,
			color: 'success'
		},
		{
			title: 'Hostel Residents',
			value: stats?.hostel_residents,
			icon: <Home fontSize="large" color="info" />,
			color: 'info'
		},
		{
			title: 'Exams Conducted',
			value: stats?.exams,
			icon: <Assessment fontSize="large" color="warning" />,
			color: 'warning'
		},
	];

	return (
		<>
			<Toolbar />
			<Box>
				<Typography variant="h4" gutterBottom>Smart College ERP Dashboard</Typography>
				{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
				<Grid container spacing={3}>
					{statCards.map((card, idx) => (
						<Grid item xs={12} sm={6} md={4} lg={2} key={card.title}>
							<Card elevation={3}>
								<CardContent>
									<Box display="flex" alignItems="center" justifyContent="space-between">
										{card.icon}
										<Chip label={card.title} color={card.color} variant="outlined" />
									</Box>
									<Typography variant="h5" sx={{ mt: 2 }}>
										{loading ? <CircularProgress size={24} /> : card.value}
									</Typography>
								</CardContent>
							</Card>
						</Grid>
					))}
				</Grid>

				{/* Recent Activity */}
				<Box mt={5}>
					<Typography variant="h6" gutterBottom>Recent Activity</Typography>
					<Paper sx={{ p: 2 }}>
						{loading ? <CircularProgress /> : (
							<>
								<Typography variant="body1">Admissions: {stats?.recent_admissions?.join(', ') || 'None'}</Typography>
								<Typography variant="body1">Fees Paid: {stats?.recent_fees?.join(', ') || 'None'}</Typography>
								<Typography variant="body1">Hostel Check-ins: {stats?.recent_hostel?.join(', ') || 'None'}</Typography>
								<Typography variant="body1">Exams: {stats?.recent_exams?.join(', ') || 'None'}</Typography>
							</>
						)}
					</Paper>
				</Box>
			</Box>
		</>
	);
}

export default Dashboard;
