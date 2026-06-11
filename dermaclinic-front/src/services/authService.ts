import api from './api';
import type { AuthUser, LoginPayload, LoginResponse } from '../types';

export async function login(email: string, password: string): Promise<AuthUser> {
  const payload: LoginPayload = { email, password };
  const { data } = await api.post<LoginResponse>('/auth/login', payload);
  localStorage.setItem('gfa_token', data.token);
  localStorage.setItem('gfa_user', JSON.stringify(data.user));
  return data.user;
}

export function logout(): void {
  localStorage.removeItem('gfa_token');
  localStorage.removeItem('gfa_user');
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem('gfa_user');
  return raw ? (JSON.parse(raw) as AuthUser) : null;
}

export function getToken(): string | null {
  return localStorage.getItem('gfa_token');
}