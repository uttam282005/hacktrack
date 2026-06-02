import { createHackathon } from './data/defaults';
import { storage } from './data/localStorageAdapter';
const touch = (hackathon) => ({ ...hackathon, updatedAt: new Date().toISOString() });
export class Store {
    state = storage.load();
    listeners = new Set();
    getState() {
        return this.state;
    }
    subscribe(listener) {
        this.listeners.add(listener);
        listener(this.state);
        return () => this.listeners.delete(listener);
    }
    setState(next) {
        this.state = next;
        storage.save(this.state);
        this.listeners.forEach((listener) => listener(this.state));
    }
    updatePreferences(updates) {
        this.setState({ ...this.state, preferences: { ...this.state.preferences, ...updates } });
    }
    addHackathon() {
        const hackathon = createHackathon();
        this.setState({
            ...this.state,
            hackathons: [hackathon, ...this.state.hackathons],
            preferences: { ...this.state.preferences, selectedHackathonId: hackathon.id },
        });
    }
    deleteHackathon(id) {
        const hackathons = this.state.hackathons.filter((hackathon) => hackathon.id !== id);
        this.setState({
            ...this.state,
            hackathons,
            preferences: {
                ...this.state.preferences,
                selectedHackathonId: this.state.preferences.selectedHackathonId === id ? (hackathons[0]?.id ?? null) : this.state.preferences.selectedHackathonId,
            },
        });
    }
    updateHackathon(id, key, value) {
        this.setState({
            ...this.state,
            hackathons: this.state.hackathons.map((hackathon) => (hackathon.id === id ? touch({ ...hackathon, [key]: value }) : hackathon)),
        });
    }
    updateSelected(updates) {
        const selected = this.getSelectedHackathon();
        if (!selected)
            return;
        this.setState({
            ...this.state,
            hackathons: this.state.hackathons.map((hackathon) => (hackathon.id === selected.id ? touch({ ...hackathon, ...updates }) : hackathon)),
        });
    }
    getSelectedHackathon() {
        return this.state.hackathons.find((hackathon) => hackathon.id === this.state.preferences.selectedHackathonId) ?? this.state.hackathons[0] ?? null;
    }
}
//# sourceMappingURL=appState.js.map