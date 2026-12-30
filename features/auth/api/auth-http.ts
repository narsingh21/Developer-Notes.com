import axios from 'axios';

export const authHttp = axios.create({
  baseURL: '/api/auth',
  withCredentials: true,
  headers: {
    Accept: 'application/json',
  },
  timeout: 10_000,
});
