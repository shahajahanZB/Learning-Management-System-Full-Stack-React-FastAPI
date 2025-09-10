import React, { useState, useEffect } from 'react';
import {
	Box, Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid, Alert, CircularProgress, Toolbar, Chip
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Add as AddIcon, Analytics as AnalyticsIcon } from '@mui/icons-material';
import { apiService } from '../services/api';

function Hostel() {
	const [hostel, setHostel] = useState([]);
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [analyticsOpen, setAnalyticsOpen] = useState(false);
	const [analytics, setAnalytics] = useState(null);
	const [formData, setFormData] = useState({
		student_id: '',
		room_number: '',
		check_in_date: new Date().toISOString().split('T')[0],
		status: 'active'
	});
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	const columns = [
		{ field: 'id', headerName: 'ID', width: 70 },
		{ field: 'student_id', headerName: 'Student ID', width: 100 },
		{ field: 'room_number', headerName: 'Room', width: 100 },
		{ field: 'check_in_date', headerName: 'Check-in Date', width: 150 },
		{ 
			field: 'status', 
			headerName: 'Status', 
			width: 120,
			renderCell: (params) => (
				<Chip 
					label={params.value} 
					color={params.value === 'active' ? 'success' : 'default'}
					size="small"
				/>
			)
		},
		{ field: 'ai_score', headerName: 'AI Score', width: 100 },
	];

	useEffect(() => {
		fetchData();
	}, []);

	const fetchData = async () => {
		try {
			const [hostelData, studentsData] = await Promise.all([
				apiService.getHostel(),
				apiService.getStudents()
			]);
			setHostel(hostelData);
			setStudents(studentsData);
		} catch (err) {
			setError('Failed to fetch data');
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async () => {
		try {
			setLoading(true);
			const result = await apiService.createHostel({
				...formData,
				student_id: parseInt(formData.student_id),
				room_number: formData.room_number,
				check_in_date: new Date(formData.check_in_date).toISOString()
			});
			setSuccess(`Hostel record created with AI score: ${result.ai_score}`);
			setDialogOpen(false);
			setFormData({ student_id: '', room_number: '', check_in_date: new Date().toISOString().split('T')[0], status: 'active' });
			fetchData();
		} catch (err) {
			setError('Failed to create hostel record');
		} finally {
			setLoading(false);
		}
	};

	const handleAnalytics = async () => {
		try {
			const analyticsData = await apiService.getHostelAnalytics();
			setAnalytics(analyticsData);
			setAnalyticsOpen(true);
		} catch (err) {
			setError('Failed to fetch analytics');
		}
	};

	return (
		<>
			<Toolbar />
			<Box>
				<Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
					<Typography variant="h4">Hostel Management</Typography>
					<Box>
						<Button
							variant="outlined"
							startIcon={<AnalyticsIcon />}
							onClick={handleAnalytics}
							sx={{ mr: 2 }}
						>
							Analytics
						</Button>
						<Button
							variant="contained"
							startIcon={<AddIcon />}
							onClick={() => setDialogOpen(true)}
						>
							Add Hostel Record
						</Button>
					</Box>
				</Box>

				{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
				{success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

				<Paper sx={{ height: 400, width: '100%' }}>
					<DataGrid
						rows={hostel}
						columns={columns}
						pageSize={5}
						rowsPerPageOptions={[5]}
						loading={loading}
						disableSelectionOnClick
					/>
				</Paper>

				{/* Add Hostel Dialog */}
				<Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
					<DialogTitle>Add New Hostel Record</DialogTitle>
					<DialogContent>
						<Grid container spacing={2} sx={{ mt: 1 }}>
							<Grid item xs={12} sm={4}>
								<TextField
									fullWidth
									select
									label="Student"
									value={formData.student_id}
									onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
									SelectProps={{ native: true }}
								>
									<option value="">Select Student</option>
									{students.map((student) => (
										<option key={student.id} value={student.id}>
											{student.name} ({student.email})
										</option>
									))}
								</TextField>
							</Grid>
							<Grid item xs={12} sm={4}>
								<TextField
									fullWidth
									label="Room Number"
									value={formData.room_number}
									onChange={(e) => setFormData({ ...formData, room_number: e.target.value })}
								/>
							</Grid>
							<Grid item xs={12} sm={4}>
								<TextField
									fullWidth
									label="Check-in Date"
									type="date"
									value={formData.check_in_date}
									onChange={(e) => setFormData({ ...formData, check_in_date: e.target.value })}
									InputLabelProps={{ shrink: true }}
								/>
							</Grid>
						</Grid>
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setDialogOpen(false)}>Cancel</Button>
						<Button onClick={handleSubmit} variant="contained" disabled={loading}>
							{loading ? <CircularProgress size={20} /> : 'Add Hostel Record'}
						</Button>
					</DialogActions>
				</Dialog>

				{/* Analytics Dialog */}
				<Dialog open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} maxWidth="md" fullWidth>
					<DialogTitle>Hostel Analytics</DialogTitle>
					<DialogContent>
						{analytics && (
							<Box>
								<Typography variant="h6" gutterBottom>
									Total Hostel Residents: {analytics.total_residents}
								</Typography>
								<Typography variant="body1" paragraph>
									{analytics.trend_analysis}
								</Typography>
								<Typography variant="h6" gutterBottom>
									AI Recommendations:
								</Typography>
								{analytics.recommendations.map((rec, index) => (
									<Typography key={index} variant="body2" gutterBottom>
										• {rec}
									</Typography>
								))}
							</Box>
						)}
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setAnalyticsOpen(false)}>Close</Button>
					</DialogActions>
				</Dialog>
			</Box>
		</>
	);
}

export default Hostel;
