'use client';
import { create } from 'zustand';
import type { User } from '@/types';
import { db } from '@/lib/db';

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (data: { email: string; password: string; full_name: string; role: 'client' | 'freelancer' }) => Promise<{ success: boolean; error?: string }>;
  loginAsDemo: (role: 'client' | 'freelancer' | 'admin') => void;
  logout: () => void;
  loadSession: () => void;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  isLoading: true,

  login: async (email: string) => {
    const user = db.users.getByEmail(email);
    if (user) {
      set({ user, isLoading: false });
      if (typeof window !== 'undefined') {
        localStorage.setItem('gigsphere_session', JSON.stringify(user));
      }
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  },

  signup: async (data) => {
    const existing = db.users.getByEmail(data.email);
    if (existing) return { success: false, error: 'Email already exists' };
    const user = db.users.create({
      email: data.email,
      full_name: data.full_name,
      role: data.role,
      avatar_url: '',
      bio: '',
      skills: [],
      hourly_rate: 0,
    });
    set({ user, isLoading: false });
    if (typeof window !== 'undefined') {
      localStorage.setItem('gigsphere_session', JSON.stringify(user));
    }
    return { success: true };
  },

  loginAsDemo: (role) => {
    const demoMap = { client: 'u1', freelancer: 'u2', admin: 'u5' };
    const user = db.users.getById(demoMap[role]);
    if (user) {
      set({ user, isLoading: false });
      if (typeof window !== 'undefined') {
        localStorage.setItem('gigsphere_session', JSON.stringify(user));
      }
    }
  },

  logout: () => {
    set({ user: null, isLoading: false });
    if (typeof window !== 'undefined') {
      localStorage.removeItem('gigsphere_session');
    }
  },

  loadSession: () => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem('gigsphere_session');
        if (raw) {
          const user = JSON.parse(raw) as User;
          set({ user, isLoading: false });
          return;
        }
      } catch { /* ignore */ }
    }
    set({ isLoading: false });
  },
}));
