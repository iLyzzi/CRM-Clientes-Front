import { axiosClient } from './axiosClient';
import { AuthResponse, LoginPayload, RegisterPayload } from '../types/auth';

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthResponse> {
    const { data } = await axiosClient.post<AuthResponse>('/api/auth/login', payload);
    return data;
  },
  async register(payload: RegisterPayload): Promise<AuthResponse> {
    const { data } = await axiosClient.post<AuthResponse>('/api/auth/register', payload);
    return data;
  },
};
