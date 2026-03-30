import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('fp_user')) || null,
  token: localStorage.getItem('fp_token') || null,
  isAuthenticated: !!localStorage.getItem('fp_token'),

  login: (userData, token) => {
    localStorage.setItem('fp_token', token);
    localStorage.setItem('fp_user', JSON.stringify(userData));
    set({ user: userData, token, isAuthenticated: true });
  },

  logout: () => {
    localStorage.removeItem('fp_token');
    localStorage.removeItem('fp_user');
    set({ user: null, token: null, isAuthenticated: false });
  },

  updateUser: (updates) => {
    set((state) => {
      const updated = { ...state.user, ...updates };
      localStorage.setItem('fp_user', JSON.stringify(updated));
      return { user: updated };
    });
  },
}));

export default useAuthStore;
