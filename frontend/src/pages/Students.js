import React, { useState, useEffect } from 'react';
import {
	Box, Paper, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Grid, Alert, CircularProgress, Toolbar
} from '@mui/material';
import { DataGrid } from '@mui/x-data-grid';
import { Add as AddIcon } from '@mui/icons-material';
import { apiService } from '../services/api';

function Students() {
	const [students, setStudents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [dialogOpen, setDialogOpen] = useState(false);
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		course: '',
		semester: 1
	});
	const [error, setError] = useState('');
	const [success, setSuccess] = useState('');

	const columns = [
		{ field: 'id', headerName: 'ID', width: 70 },
		{ field: 'name', headerName: 'Name', width: 200 },
		{ field: 'email', headerName: 'Email', width: 250 },
		{ field: 'course', headerName: 'Course', width: 150 },
		{ field: 'semester', headerName: 'Semester', width: 100 },
	];

	useEffect(() => {
		fetchStudents();
	}, []);

	const fetchStudents = async () => {
		try {
			const data = await apiService.getStudents();
			setStudents(data);
		} catch (err) {
			setError('Failed to fetch students');
		} finally {
			setLoading(false);
		}
	};

	const handleSubmit = async () => {
		try {
			setLoading(true);
			const result = await apiService.createStudent(formData);
			setSuccess('Student created successfully with AI insights!');
			setDialogOpen(false);
			setFormData({ name: '', email: '', phone: '', course: '', semester: 1 });
			fetchStudents();
		} catch (err) {
			setError('Failed to create student');
		} finally {
			setLoading(false);
		}
	};

	return (
		<>
			<Toolbar />
			<Box>
				<Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
					<Typography variant="h4">Students Management</Typography>
					<Button
						variant="contained"
						startIcon={<AddIcon />}
						onClick={() => setDialogOpen(true)}
					>
						Add Student
					</Button>
				</Box>

				{error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
				{success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

				<Paper sx={{ height: 400, width: '100%' }}>
					<DataGrid
						rows={students}
						columns={columns}
						pageSize={5}
						rowsPerPageOptions={[5]}
						loading={loading}
						disableSelectionOnClick
					/>
				</Paper>

				{/* Add Student Dialog */}
				<Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
					<DialogTitle>Add New Student</DialogTitle>
					<DialogContent>
						<Grid container spacing={2} sx={{ mt: 1 }}>
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Name"
									value={formData.name}
									onChange={(e) => setFormData({ ...formData, name: e.target.value })}
								/>
							</Grid>
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Email"
									value={formData.email}
									onChange={(e) => setFormData({ ...formData, email: e.target.value })}
								/>
							</Grid>
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Phone"
									value={formData.phone}
									onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
								/>
							</Grid>
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Course"
									value={formData.course}
									onChange={(e) => setFormData({ ...formData, course: e.target.value })}
								/>
							</Grid>
							<Grid item xs={12} sm={6}>
								<TextField
									fullWidth
									label="Semester"
									type="number"
									value={formData.semester}
									onChange={(e) => setFormData({ ...formData, semester: parseInt(e.target.value) })}
								/>
							</Grid>
						</Grid>
					</DialogContent>
					<DialogActions>
						<Button onClick={() => setDialogOpen(false)}>Cancel</Button>
						<Button onClick={handleSubmit} variant="contained" disabled={loading}>
							{loading ? <CircularProgress size={20} /> : 'Add Student'}
						</Button>
					</DialogActions>
				</Dialog>
			</Box>
		</>
	);
}

export default Students;
