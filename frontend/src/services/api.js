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

  // Student Dashboard specific endpoints
  getStudentProfile: async (studentId) => {
    // For now, return mock data. In production, this would be a real API call
    return {
      id: studentId || 12345,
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
    };
  },

  getStudentAttendance: async (studentId) => {
    // Mock data for attendance
    return [
      { subject: "Data Structures", attended: 42, total: 50, percentage: 84 },
      { subject: "Database Management", attended: 38, total: 45, percentage: 84.4 },
      { subject: "Computer Networks", attended: 40, total: 48, percentage: 83.3 },
      { subject: "Software Engineering", attended: 35, total: 42, percentage: 83.3 },
      { subject: "Operating Systems", attended: 44, total: 50, percentage: 88 },
      { subject: "Web Development", attended: 32, total: 40, percentage: 80 }
    ];
  },

  getStudentTimetable: async (studentId) => {
    // Mock data for timetable
    return [
      { day: "Monday", time: "9:00-10:00", subject: "Data Structures", room: "CS-101", faculty: "Dr. Smith" },
      { day: "Monday", time: "10:00-11:00", subject: "Database Management", room: "CS-102", faculty: "Prof. Johnson" },
      { day: "Monday", time: "11:15-12:15", subject: "Computer Networks", room: "CS-103", faculty: "Dr. Brown" },
      { day: "Tuesday", time: "9:00-10:00", subject: "Software Engineering", room: "CS-104", faculty: "Prof. Davis" },
      { day: "Tuesday", time: "10:00-11:00", subject: "Operating Systems", room: "CS-105", faculty: "Dr. Wilson" },
      { day: "Tuesday", time: "11:15-12:15", subject: "Web Development Lab", room: "CS-Lab1", faculty: "Prof. Taylor" }
    ];
  },

  getStudentExams: async (studentId) => {
    // Mock data for exams
    return [
      { subject: "Data Structures", date: "2024-12-20", time: "10:00 AM", room: "Hall A", type: "Mid-term", status: "Upcoming" },
      { subject: "Database Management", date: "2024-12-22", time: "2:00 PM", room: "Hall B", type: "Mid-term", status: "Upcoming" },
      { subject: "Computer Networks", date: "2024-12-24", time: "10:00 AM", room: "Hall C", type: "Mid-term", status: "Upcoming" },
      { subject: "Software Engineering", date: "2024-11-15", time: "10:00 AM", room: "Hall A", type: "Assignment", status: "Completed" },
      { subject: "Operating Systems", date: "2024-11-18", time: "2:00 PM", room: "Hall B", type: "Quiz", status: "Completed" }
    ];
  },

  getStudentResults: async (studentId) => {
    // Mock data for results
    return [
      { semester: 5, subject: "Algorithm Analysis", credits: 4, grade: "A", points: 9.0 },
      { semester: 5, subject: "Computer Graphics", credits: 3, grade: "A-", points: 8.5 },
      { semester: 5, subject: "Machine Learning", credits: 4, grade: "B+", points: 8.0 },
      { semester: 5, subject: "Software Testing", credits: 3, grade: "A", points: 9.0 },
      { semester: 4, subject: "Data Structures", credits: 4, grade: "A+", points: 10.0 },
      { semester: 4, subject: "Database Systems", credits: 4, grade: "A", points: 9.0 },
      { semester: 4, subject: "Computer Networks", credits: 3, grade: "B+", points: 8.0 }
    ];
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

  // AI Assistant - Regular chat
  chatWithAI: async (query) => {
    const response = await apiClient.post('/ai/chat', { query });
    return response.data;
  },

  // AI Assistant - Streaming chat (Note: This uses fetch instead of axios for streaming)
  chatWithAIStream: async (query, onChunk, onComplete, onError) => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_BASE_URL}/ai/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
        },
        body: JSON.stringify({ query })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') {
              onComplete && onComplete();
              return;
            }

            try {
              const parsed = JSON.parse(data);
              if (parsed.chunk) {
                onChunk && onChunk(parsed.chunk);
              } else if (parsed.error) {
                onError && onError(parsed.error);
                return;
              }
            } catch (e) {
              // Ignore JSON parsing errors for incomplete chunks
            }
          }
        }
      }
    } catch (error) {
      onError && onError(error.message);
    }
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