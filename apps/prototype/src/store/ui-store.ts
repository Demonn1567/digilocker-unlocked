import { create } from "zustand";

export interface SharePreset {
  bundleId?: string;
  docIds?: string[];
}

interface UiState {
  shareOpen: boolean;
  shareNonce: number;
  sharePreset: SharePreset;
  searchOpen: boolean;
  openShare: (preset?: SharePreset) => void;
  closeShare: () => void;
  setSearchOpen: (open: boolean) => void;
}

export const useUi = create<UiState>(function createUiStore(set) {
  return {
    shareOpen: false,
    shareNonce: 0,
    sharePreset: {},
    searchOpen: false,
    openShare(preset = {}) {
      set(function next(state) {
        return { shareOpen: true, sharePreset: preset, shareNonce: state.shareNonce + 1 };
      });
    },
    closeShare() {
      set({ shareOpen: false });
    },
    setSearchOpen(open) {
      set({ searchOpen: open });
    },
  };
});
