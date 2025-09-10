import React, { useState, useEffect } from 'react';
import {
	Box, Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid, Alert, CircularProgress, Toolbar, Card, CardContent, Chip
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Add as AddIcon, Analytics as AnalyticsIcon } from '@mui/icons-material';
import { apiService } from '../services/api';

function Admissions() {
	const [admissions, setAdmissions] = useState([]);
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [analyticsOpen, setAnalyticsOpen] = useState(false);
	const [analytics, setAnalytics] = useState(null);
	const [formData, setFormData] = useState({
		student_id: '',
		application_date: new Date().toISOString().split('T')[0],
		status: 'pending'
	});
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	const columns = [
		{ field: 'id', headerName: 'ID', width: 70 },
		{ field: 'student_id', headerName: 'Student ID', width: 100 },
		{ field: 'application_date', headerName: 'Application Date', width: 150 },
		{ 
			field: 'status', 
			headerName: 'Status', 
			width: 120,
			renderCell: (params) => (
				<Chip 
					label={params.value} 
					color={params.value === 'approved' ? 'success' : params.value === 'rejected' ? 'error' : 'default'}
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
			const [admissionsData, studentsData] = await Promise.all([
				apiService.getAdmissions(),
				apiService.getStudents()
			]);
			setAdmissions(admissionsData);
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
			const result = await apiService.createAdmission({
				...formData,
				student_id: parseInt(formData.student_id),
				application_date: new Date(formData.application_date).toISOString()
			});
			setSuccess(`Admission created with AI score: ${result.ai_score}`);
			setDialogOpen(false);
			setFormData({ student_id: '', application_date: new Date().toISOString().split('T')[0], status: 'pending' });
			fetchData();
		} catch (err) {
			setError('Failed to create admission');
		} finally {
			setLoading(false);
		}
	};

	const handleAnalytics = async () => {
		try {
			const analyticsData = await apiService.getAdmissionAnalytics();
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
					<Typography variant="h4">Admissions Management</Typography>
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
							Add Admission
						</Button>
					</Box>
				</Box>

				{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
				{success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

				<Paper sx={{ height: 400, width: '100%' }}>
					<DataGrid
						rows={admissions}
						columns={columns}
						pageSize={5}
						rowsPerPageOptions={[5]}
						loading={loading}
						disableSelectionOnClick
					/>
				</Paper>

				{/* Add Admission Dialog */}
				<Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
					<DialogTitle>Add New Admission</DialogTitle>
					<DialogContent>
						<Grid container spacing={2} sx={{ mt: 1 }}>
							<Grid item xs={12} sm={6}>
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
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Application Date"
									type="date"
									value={formData.application_date}
									onChange={(e) => setFormData({ ...formData, application_date: e.target.value })}
									InputLabelProps={{ shrink: true }}
								/>
							</Grid>
						</Grid>
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setDialogOpen(false)}>Cancel</Button>
						<Button onClick={handleSubmit} variant="contained" disabled={loading}>
							{loading ? <CircularProgress size={20} /> : 'Add Admission'}
						</Button>
					</DialogActions>
				</Dialog>

				{/* Analytics Dialog */}
				<Dialog open={analyticsOpen} onClose={() => setAnalyticsOpen(false)} maxWidth="md" fullWidth>
					<DialogTitle>Admission Analytics</DialogTitle>
					<DialogContent>
						{analytics && (
							<Box>
								<Typography variant="h6" gutterBottom>
									Total Applications: {analytics.total_applications}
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

export default Admissions;
