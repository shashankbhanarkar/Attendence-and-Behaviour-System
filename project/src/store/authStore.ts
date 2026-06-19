import { create } from 'zustand';
import { supabase } from '../lib/supabase';
import type { User } from '../types/auth';

interface AuthState {
  user: User | null;
  loading: boolean;
  signIn: (id: string, password: string, role: 'student' | 'faculty') => Promise<void>;
  signOut: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  signIn: async (id, password, role) => {
    // For demo purposes, we'll use hardcoded credentials
    // In production, this should be replaced with actual Supabase authentication
    const demoCredentials = {
      student: {
        id: 'shashank@gmail.com',
        password: 'Shashank@123',
        name: 'Shashank Bhanarkar'
      },
      faculty: {
        id: 'chaflekar@gmail.com',
        password: 'Shehal@123',
        name: 'Snehal Chaflekar'
      }
    };

    const validCredentials = role === 'student' ? demoCredentials.student : demoCredentials.faculty;

    if (id === validCredentials.id && password === validCredentials.password) {
      set({
        user: {
          id: validCredentials.id,
          name: validCredentials.name,
          role,
        },
      });
    } else {
      throw new Error('Invalid credentials');
    }
  },
  signOut: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },
  setUser: (user) => set({ user }),
}));