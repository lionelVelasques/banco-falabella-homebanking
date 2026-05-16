import axios from 'axios';

const API = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API,
  headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export async function register(userData) {
  const res = await api.post('/auth/register', userData);
  return res.data;
}

export async function login(email, password) {
  const res = await api.post('/auth/login', { email, password });
  return res.data;
}

export function guardarSesion(token, user) {
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
}

export function obtenerSesion() {
  const token = localStorage.getItem('token');
  const user = localStorage.getItem('user');
  if (!token) return null;
  return { token, user: JSON.parse(user) };
}

export function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
}

export function haySesion() {
  return !!localStorage.getItem('token');
}

export async function obtenerDatosUsuario() {
  const res = await api.get('/user/me');
  return res.data;
}

export async function obtenerMovimientos() {
  const res = await api.get('/user/transactions');
  return res.data;
}