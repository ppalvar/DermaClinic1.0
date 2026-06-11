import api from './api';
import type { User, CreateUserPayload, UpdateUserPayload } from '../types';

export const getUsers = (): Promise<User[]> =>
    api.get<User[]>('/users').then((r) => r.data);

export const createUser = (payload: CreateUserPayload): Promise<User> =>
    api.post<User>('/users', payload).then((r) => r.data);

export const updateUser = (id: number, payload: UpdateUserPayload): Promise<User> =>
    api.put<User>(`/users/${id}`, payload).then((r) => r.data);

export const toggleUserActive = (id: number): Promise<User> =>
    api.patch<User>(`/users/${id}/toggle-active`, {}).then((r) => r.data);

export const deleteUser = (id: number): Promise<void> =>
    api.delete(`/users/${id}`).then(() => undefined);