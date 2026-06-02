import type { AppState, StorageAdapter } from '../types';
import { initialState } from './defaults';

const STORAGE_KEY = 'hacktrack-lite-state-v1';

const mergeState = (value: Partial<AppState>): AppState => ({
  ...initialState,
  ...value,
  preferences: {
    ...initialState.preferences,
    ...value.preferences,
  },
  hackathons: Array.isArray(value.hackathons) ? value.hackathons : [],
});

export class LocalStorageAdapter implements StorageAdapter<AppState> {
  load(): AppState {
    if (typeof window === 'undefined') {
      return initialState;
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return initialState;
    }

    try {
      return mergeState(JSON.parse(raw) as Partial<AppState>);
    } catch {
      return initialState;
    }
  }

  save(value: AppState): void {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  }

  clear(): void {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}

export const storage = new LocalStorageAdapter();
