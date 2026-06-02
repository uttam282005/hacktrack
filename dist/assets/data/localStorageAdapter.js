import { initialState } from './defaults';
const STORAGE_KEY = 'hacktrack-lite-state-v1';
const mergeState = (value) => ({
    ...initialState,
    ...value,
    preferences: {
        ...initialState.preferences,
        ...value.preferences,
    },
    hackathons: Array.isArray(value.hackathons) ? value.hackathons : [],
});
export class LocalStorageAdapter {
    load() {
        if (typeof window === 'undefined') {
            return initialState;
        }
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (!raw) {
            return initialState;
        }
        try {
            return mergeState(JSON.parse(raw));
        }
        catch {
            return initialState;
        }
    }
    save(value) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    }
    clear() {
        window.localStorage.removeItem(STORAGE_KEY);
    }
}
export const storage = new LocalStorageAdapter();
//# sourceMappingURL=localStorageAdapter.js.map