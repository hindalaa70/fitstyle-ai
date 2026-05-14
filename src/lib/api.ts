const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function base64ToFile(base64: string, filename: string, mimeType = 'image/jpeg') {
  const byteString = atob(base64);
  const bytes = new Uint8Array(byteString.length);

  for (let i = 0; i < byteString.length; i += 1) {
    bytes[i] = byteString.charCodeAt(i);
  }

  return new File([bytes], filename, { type: mimeType });
}

export class ApiClient {
  private token: string | null = localStorage.getItem('token');
  
  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }
  
  clearToken() {
    this.token = null;
    localStorage.removeItem('token');
  }
  
  private async request(endpoint: string, options: RequestInit = {}) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(this.token && { Authorization: `Bearer ${this.token}` }),
      ...(options.headers as Record<string, string>),
    };
    
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers,
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }
    
    return response.json();
  }
  
  async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const responseText = await response.text();
    const data = responseText ? JSON.parse(responseText) : null;
    if (!response.ok) {
      throw new Error(data?.detail || 'Login failed');
    }
    this.setToken(data.access_token);
    return data;
  }
  
  async register(email: string, password: string) {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const responseText = await response.text();
    const data = responseText ? JSON.parse(responseText) : null;
    if (!response.ok) {
      throw new Error(data?.detail || 'Registration failed');
    }
    this.setToken(data.access_token);
    return data;
  }
  
  async getMe() {
    return this.request('/auth/me');
  }
  
  async analyzeImage(file: File) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`${API_URL}/image/analyze`, {
      method: 'POST',
      body: formData,
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : {},
    });
    
    return response.json();
  }

  async analyzeImageBase64(base64: string) {
    return this.analyzeImage(base64ToFile(base64, 'person.jpg'));
  }

  async analyzeProductImage(base64: string) {
    const file = base64ToFile(base64, 'product.jpg');
    const formData = new FormData();
    formData.append('file', file);

    const response = await fetch(`${API_URL}/image/product/analyze`, {
      method: 'POST',
      body: formData,
      headers: this.token ? { Authorization: `Bearer ${this.token}` } : {},
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.statusText}`);
    }

    return response.json();
  }
  
  async recommendOutfits(bodyType: string, skinTone: string, occasion: string) {
    return this.request('/image/recommend', {
      method: 'POST',
      body: JSON.stringify({ bodyType, skinTone, occasion }),
    });
  }
  
  async generatePdf(bodyType: string, recommendations: any[]) {
    const params = new URLSearchParams({
      body_type: bodyType,
      recommendations: JSON.stringify(recommendations),
    });
    return this.request(`/pdf/generate?${params}`);
  }
}

export const api = new ApiClient();
