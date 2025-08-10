const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002/api'

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
    this.token = localStorage.getItem('token')
  }

  // Helper method to make requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    }

    // Add auth token if available
    if (this.token) {
      config.headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(url, config)
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth methods
  async register(userData) {
    return this.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    })
  }

  async login(credentials) {
    const response = await this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    })

    if (response.token) {
      this.setToken(response.token)
    }

    return response
  }

  async loginWithGitHub(code) {
    const response = await this.request('/auth/github', {
      method: 'POST',
      body: JSON.stringify({ code }),
    })

    if (response.token) {
      this.setToken(response.token)
    }

    return response
  }

  async getCurrentUser() {
    return this.request('/auth/me')
  }

  async logout() {
    this.removeToken()
    return this.request('/auth/logout', { method: 'POST' })
  }

  // Token management
  setToken(token) {
    this.token = token
    localStorage.setItem('token', token)
  }

  removeToken() {
    this.token = null
    localStorage.removeItem('token')
  }

  // Apps methods
  async getApps(params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/apps?${queryString}`)
  }

  async getApp(id) {
    return this.request(`/apps/${id}`)
  }

  async createApp(appData) {
    // Handle FormData for file uploads
    const isFormData = appData instanceof FormData

    return this.request('/apps', {
      method: 'POST',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? appData : JSON.stringify(appData),
    })
  }

  async updateApp(id, appData) {
    const isFormData = appData instanceof FormData

    return this.request(`/apps/${id}`, {
      method: 'PUT',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? appData : JSON.stringify(appData),
    })
  }

  async deleteApp(id) {
    return this.request(`/apps/${id}`, { method: 'DELETE' })
  }

  async starApp(id) {
    return this.request(`/apps/${id}/star`, { method: 'POST' })
  }

  async forkApp(id) {
    return this.request(`/apps/${id}/fork`, { method: 'POST' })
  }

  async getCategories() {
    return this.request('/apps/meta/categories')
  }

  async getTechStacks() {
    return this.request('/apps/meta/tech-stacks')
  }

  // Users methods
  async getUserProfile(username) {
    return this.request(`/users/${username}`)
  }

  async updateProfile(profileData) {
    const isFormData = profileData instanceof FormData

    return this.request('/users/profile', {
      method: 'PUT',
      headers: isFormData ? {} : { 'Content-Type': 'application/json' },
      body: isFormData ? profileData : JSON.stringify(profileData),
    })
  }

  async getUserApps(username, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/users/${username}/apps?${queryString}`)
  }

  async getStarredApps(username, params = {}) {
    const queryString = new URLSearchParams(params).toString()
    return this.request(`/users/${username}/starred?${queryString}`)
  }

  async followUser(username) {
    return this.request(`/users/${username}/follow`, { method: 'POST' })
  }

  // Analytics methods
  async getPlatformAnalytics() {
    return this.request('/analytics/platform')
  }

  async getTrendingApps(period = '7d', limit = 10) {
    return this.request(`/analytics/trending?period=${period}&limit=${limit}`)
  }

  async getAppAnalytics(id) {
    return this.request(`/analytics/app/${id}`)
  }

  async getUserAnalytics() {
    return this.request('/analytics/user')
  }

  async trackInteraction(appId, action, metadata = {}) {
    return this.request('/analytics/track', {
      method: 'POST',
      body: JSON.stringify({ appId, action, metadata }),
    })
  }

  // Connectors methods
  async getConnectorStatus() {
    return this.request('/connectors/status')
  }

  async testReplicateConnection(model) {
    return this.request('/connectors/replicate/test', {
      method: 'POST',
      body: JSON.stringify({ model }),
    })
  }

  async deployToReplicate(model, input) {
    return this.request('/connectors/replicate/deploy', {
      method: 'POST',
      body: JSON.stringify({ model, input }),
    })
  }

  async testHuggingFaceConnection(model) {
    return this.request('/connectors/huggingface/test', {
      method: 'POST',
      body: JSON.stringify({ model }),
    })
  }

  async createHuggingFaceSpace(name, description, sdk = 'gradio') {
    return this.request('/connectors/huggingface/create-space', {
      method: 'POST',
      body: JSON.stringify({ name, description, sdk }),
    })
  }

  // Health check
  async healthCheck() {
    return this.request('/health')
  }
}

export default new ApiService()