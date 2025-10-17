import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const callAPI = {
  simulateCall: (scenario) => 
    api.post('/call/simulate', { scenario }),

  handleCall: (customerPhone, question) =>
    api.post('/call', { customer_phone: customerPhone, question }),
};

export const requestsAPI = {
  getAll: (status) => 
    api.get('/requests', { params: status ? { status } : {} }),
  
  getPending: () => 
    api.get('/requests/pending'),
  
  getById: (id) => 
    api.get(`/requests/${id}`),
  
  update: (id, data) => 
    api.put(`/requests/${id}`, data),
};

export const knowledgeAPI = {
  getAll: () => 
    api.get('/knowledge'),
  
  addEntry: (question, answer) =>
    api.post('/knowledge', { question, answer }),
  
  search: (query) =>
    api.get('/knowledge/search', { params: { q: query } }),
};