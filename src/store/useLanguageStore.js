import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useLanguageStore = create(
  persist(
    (set) => ({
      language: 'ko', // 기본값 (localStorage에 값이 없을 때 사용)
      setLanguage: (lang) => set({ language: lang }),
      toggleLanguage: () => set((state) => ({
        language: state.language === 'ko' ? 'en' : 'ko'
      })),
    }),
    {
      name: 'language-storage', // localStorage key
    }
  )
);

export default useLanguageStore;

