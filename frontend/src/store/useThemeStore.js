import { create } from 'zustand';

const useThemeStore = create((set) => ({
  isDark: true, // Default dark mode

  toggleTheme: () =>
    set((state) => {
      const next = !state.isDark;
      if (next) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      return { isDark: next };
    }),

  initTheme: () => {
    // Always start dark
    document.documentElement.classList.add('dark');
  },
}));

export default useThemeStore;
