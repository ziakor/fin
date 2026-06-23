import { create } from 'zustand';

type AppState = Readonly<{
  isSidebarOpen: boolean;
}>;

type AppActions = Readonly<{
  setSidebarOpen: (isSidebarOpen: boolean) => void;
  toggleSidebar: () => void;
}>;

type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>()((set) => ({
  isSidebarOpen: false,
  setSidebarOpen: (isSidebarOpen) => {
    set({ isSidebarOpen });
  },
  toggleSidebar: () => {
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen }));
  },
}));
