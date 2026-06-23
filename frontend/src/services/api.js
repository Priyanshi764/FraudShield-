import axios from 'axios';

// Get API base URL from environment or use default
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors
    if (error.response?.status === 404) {
      console.error('Resource not found');
    } else if (error.response?.status === 500) {
      console.error('Server error');
    } else if (error.message === 'Network Error') {
      console.error('Network error - cannot connect to API');
    }
    return Promise.reject(error);
  }
);

/**
 * APK Analysis API Service
 */
export const apkService = {
  /**
   * Upload APK file for analysis
   * @param {File} file - APK file to upload
   * @param {Function} onUploadProgress - Progress callback
   * @returns {Promise} Analysis result
   */
  uploadAPK: (file, onUploadProgress) => {
    const formData = new FormData();
    formData.append('apk', file);
    
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
    });
  },

  /**
   * Get all previous analysis reports
   * @returns {Promise} Array of reports
   */
  getReports: () => {
    return apiClient.get('/reports');
  },

  /**
   * Generate PDF report for an analysis
   * @param {Object} reportData - Report data to generate PDF from
   * @returns {Promise} PDF file blob
   */
  generatePDF: (reportData) => {
    return apiClient.post('/generate-pdf', reportData, {
      responseType: 'blob',
    });
  },
};

/**
 * Chat API Service
 */
export const chatService = {
  /**
   * Send message to AI analyst
   * @param {Object} report - APK analysis report
   * @param {string} question - User question
   * @returns {Promise} AI response
   */
  sendMessage: (report, question) => {
    return apiClient.post('/chat', {
      report: JSON.stringify(report),
      question,
    });
  },
};

/**
 * Intelligence/Analysis API Service
 */
export const intelligenceService = {
  /**
   * Get detailed intelligence analysis
   * @param {Object} report - APK analysis report
   * @returns {Promise} Intelligence data with attack story, impact, response plan, compliance
   */
  getIntelligence: (report) => {
    return apiClient.post('/intelligence', report);
  },
};

/**
 * Error handler utility
 * @param {Error} error - Axios error object
 * @returns {string} User-friendly error message
 */
export const getErrorMessage = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.error || 'An error occurred on the server';
  } else if (error.request) {
    // Request made but no response received
    return 'No response from server. Please check your connection.';
  } else {
    // Error in request setup
    return error.message || 'An unexpected error occurred';
  }
};

export default apiClient;
