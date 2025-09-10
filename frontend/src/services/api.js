import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const apiService = {
  // Authentication
  login: async (username, password) => {
    const response = await apiClient.post('/auth/login', { username, password });
    return response.data;
  },

  // Students
  getStudents: async () => {
    const response = await apiClient.get('/students/');
    return response.data;
  },

  createStudent: async (studentData) => {
    const response = await apiClient.post('/students/', studentData);
    return response.data;
  },

  getStudent: async (studentId) => {
    const response = await apiClient.get(`/students/${studentId}`);
    return response.data;
  },

  // Admissions
  getAdmissions: async () => {
    const response = await apiClient.get('/admissions/');
    return response.data;
  },

  createAdmission: async (admissionData) => {
    const response = await apiClient.post('/admissions/', admissionData);
    return response.data;
  },

  getAdmissionAnalytics: async () => {
    const response = await apiClient.get('/admissions/analytics');
    return response.data;
  },

  // Fees
  getFees: async () => {
    const response = await apiClient.get('/fees/');
    return response.data;
  },

  createFee: async (feeData) => {
    const response = await apiClient.post('/fees/', feeData);
    return response.data;
  },

  predictDefaulters: async () => {
    const response = await apiClient.get('/fees/defaulter-prediction');
    return response.data;
  },

  // Hostel
  allocateRoom: async (allocationData) => {
    const response = await apiClient.post('/hostel/allocate', allocationData);
    return response.data;
  },

  getHostelRooms: async () => {
    const response = await apiClient.get('/hostel/rooms');
    return response.data;
  },

  getHostelAnalytics: async () => {
    const response = await apiClient.get('/hostel/occupancy-analytics');
    return response.data;
  },

  // Examinations
  getExams: async () => {
    const response = await apiClient.get('/exams/');
    return response.data;
  },

  scheduleExam: async (examData) => {
    const response = await apiClient.post('/exams/schedule', examData);
    return response.data;
  },

  getPerformanceAnalysis: async (studentId) => {
    const response = await apiClient.get(`/exams/performance-analysis/${studentId}`);
    return response.data;
  },

  // Dashboard
  getDashboardInsights: async () => {
    const response = await apiClient.get('/dashboard/insights');
    return response.data;
  },

  getPredictions: async () => {
    const response = await apiClient.get('/dashboard/predictions');
    return response.data;
  },

  // AI Assistant
  chatWithAI: async (query) => {
    const response = await apiClient.post('/ai/chat', { query });
    return response.data;
  },

  // Document Processing
  processDocument: async (fileData, docType) => {
    const response = await apiClient.post('/documents/process', { 
      file_data: fileData, 
      doc_type: docType 
    });
    return response.data;
  },

  // Health Check
  healthCheck: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },
};

export default apiService;
