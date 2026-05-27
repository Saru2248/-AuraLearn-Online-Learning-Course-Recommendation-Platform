const API_URL = '/api';

// Helper to get auth headers
const getHeaders = () => {
  const token = localStorage.getItem('token');
  const headers = {
    'Content-Type': 'application/json'
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

// Response helper
const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
};

export const api = {
  // Authentication & Profile Services
  auth: {
    login: async (email, password) => {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ email, password })
      });
      return handleResponse(res);
    },

    register: async (username, email, password, interests, skills) => {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ username, email, password, interests, skills })
      });
      return handleResponse(res);
    },

    getMe: async () => {
      const res = await fetch(`${API_URL}/auth/me`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },

    updateProfile: async (profileData) => {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify(profileData)
      });
      return handleResponse(res);
    }
  },

  // Courses Services
  courses: {
    getAll: async (category = '', search = '') => {
      let queryParams = [];
      if (category) queryParams.push(`category=${encodeURIComponent(category)}`);
      if (search) queryParams.push(`search=${encodeURIComponent(search)}`);
      
      const queryString = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
      const res = await fetch(`${API_URL}/courses${queryString}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },

    getById: async (id) => {
      const res = await fetch(`${API_URL}/courses/${id}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Enrollment Services
  enrollments: {
    enroll: async (courseId) => {
      const res = await fetch(`${API_URL}/enrollments`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({ courseId })
      });
      return handleResponse(res);
    },

    getMyEnrollments: async () => {
      const res = await fetch(`${API_URL}/enrollments/my`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Recommendation Services
  recommendations: {
    get: async () => {
      const res = await fetch(`${API_URL}/recommendations`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  },

  // Progress Tracking Services
  progress: {
    get: async (courseId) => {
      const res = await fetch(`${API_URL}/progress/${courseId}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    },

    update: async (courseId, lessonIndex, isCompleted) => {
      const res = await fetch(`${API_URL}/progress/${courseId}`, {
        method: 'PUT',
        headers: getHeaders(),
        body: JSON.stringify({ lessonIndex, isCompleted })
      });
      return handleResponse(res);
    }
  },

  // Video Search Services (YouTube Data API via backend proxy)
  videos: {
    search: async (query) => {
      const res = await fetch(`${API_URL}/videos/search?q=${encodeURIComponent(query)}`, {
        method: 'GET',
        headers: getHeaders()
      });
      return handleResponse(res);
    }
  }
};
