import { create } from 'zustand'

export const useStore = create((set) => ({

  isDay: true,
  toggleDayNight: () => set((state) => ({ isDay: !state.isDay })),
  
  
  started: false,
  setStarted: (value) => set({ started: value }),
  
  
  currentPage: null, 
  setPage: (page) => set({ currentPage: page, currentProject: null }),

 
  currentProject: null,
  setCurrentProject: (projectId) => set({ currentProject: projectId }),


  isMenuOpen: false,
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  setMenuOpen: (isOpen) => set({ isMenuOpen: isOpen }),

 
  isMusicEnabled: true, 
  toggleMusic: () => set((state) => ({ isMusicEnabled: !state.isMusicEnabled })),

 
  currentSongIndex: 0, 
  
  nextSong: () => set((state) => ({ 
    currentSongIndex: (state.currentSongIndex + 1) % 3 
  })),

 
  isMuted: false,
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
}))