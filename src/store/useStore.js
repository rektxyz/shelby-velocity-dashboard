import { create } from "zustand";

export const useStore = create((set) => ({
  wallet: null,
  setWallet: (wallet) => set({ wallet }),
}));
