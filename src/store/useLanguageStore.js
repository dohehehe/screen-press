import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

/**
 * Zustand Store for Language
 * 
 * - 기본값: 'ko'
 * - localStorage에 자동 저장/복원
 * - 서버에서는 항상 기본값 'ko' 사용 (hydration 일치)
 */
const useLanguageStore = create(
  persist(
    (set) => ({
      language: 'ko',
      setLanguage: (lang) => set({ language: lang }),
      toggleLanguage: () => set((state) => ({
        language: state.language === 'ko' ? 'en' : 'ko'
      })),
    }),
    {
      name: 'language-storage',
      storage: typeof window !== 'undefined'
        ? createJSONStorage(() => localStorage)
        : undefined,
    }
  )
);

export default useLanguageStore;

