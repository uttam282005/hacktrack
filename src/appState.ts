import type { AppState, Hackathon, UiPreferences } from './types';
import { createHackathon } from './data/defaults';
import { storage } from './data/localStorageAdapter';

type Listener = (state: AppState) => void;

const touch = <T extends Hackathon>(hackathon: T): T => ({ ...hackathon, updatedAt: new Date().toISOString() });

export class Store {
  private state: AppState = storage.load();
  private readonly listeners = new Set<Listener>();

  getState(): AppState {
    return this.state;
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.state);
    return () => this.listeners.delete(listener);
  }

  setState(next: AppState): void {
    this.state = next;
    storage.save(this.state);
    this.listeners.forEach((listener) => listener(this.state));
  }

  updatePreferences(updates: Partial<UiPreferences>): void {
    this.setState({ ...this.state, preferences: { ...this.state.preferences, ...updates } });
  }

  addHackathon(): void {
    const hackathon = createHackathon();
    this.setState({
      ...this.state,
      hackathons: [hackathon, ...this.state.hackathons],
      preferences: { ...this.state.preferences, selectedHackathonId: hackathon.id },
    });
  }

  deleteHackathon(id: string): void {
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

  updateHackathon<K extends keyof Hackathon>(id: string, key: K, value: Hackathon[K]): void {
    this.setState({
      ...this.state,
      hackathons: this.state.hackathons.map((hackathon) => (hackathon.id === id ? touch({ ...hackathon, [key]: value }) : hackathon)),
    });
  }

  updateSelected(updates: Partial<Hackathon>): void {
    const selected = this.getSelectedHackathon();
    if (!selected) return;
    this.setState({
      ...this.state,
      hackathons: this.state.hackathons.map((hackathon) => (hackathon.id === selected.id ? touch({ ...hackathon, ...updates }) : hackathon)),
    });
  }

  getSelectedHackathon(): Hackathon | null {
    return this.state.hackathons.find((hackathon) => hackathon.id === this.state.preferences.selectedHackathonId) ?? this.state.hackathons[0] ?? null;
  }
}
