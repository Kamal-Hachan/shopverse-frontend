const API_BASE_URL = 'http://localhost:8080/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
    this.token = localStorage.getItem('token');
  }

  setAuthToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }

  getAuthHeaders() {
    const headers = {
      'Content-Type': 'application/json',
    };

    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }

    return headers;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: this.getAuthHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (response.status === 401) {
        // Token expired or invalid
        this.setAuthToken(null);
        window.location.href = '/login';
        return null;
      }

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(errorData || `HTTP error! status: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        return await response.json();
      }
      
      return await response.text();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Auth endpoints
  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    if (response && response.token) {
      this.setAuthToken(response.token);
    }
    
    return response;
  }

  logout() {
    this.setAuthToken(null);
    window.location.href = '/login';
  }

  // Product endpoints
  async getProducts() {
    return await this.request('/products');
  }

  async getProduct(id) {
    return await this.request(`/products/${id}`);
  }

  async getLowStockProducts() {
    return await this.request('/products/low-stock');
  }

  async searchProducts(query) {
    return await this.request(`/products/search?query=${encodeURIComponent(query)}`);
  }

  // User endpoints
  async getCurrentUser() {
    // This would need to be implemented in the backend
    return await this.request('/auth/me');
  }

  // Dashboard/Analytics endpoints
  async getDashboardStats() {
    // This would need to be implemented in the backend
    return await this.request('/analytics/dashboard');
  }

  // Test endpoint
  async testConnection() {
    try {
      const response = await fetch(`${this.baseURL}/actuator/health`);
      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

export default new ApiService();
