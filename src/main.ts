import { Store } from './appState';
import { clear, h } from './shared/dom';
import { icons } from './shared/icons';
import { renderAnalyticsDashboard } from './features/analytics/AnalyticsDashboard';
import { renderHackathonCRM } from './features/hackathons/HackathonCRM';
import { renderProjectPanel } from './features/projects/ProjectPanel';
import { renderImportExport } from './features/settings/ImportExport';
import { renderTaskBoard } from './features/tasks/TaskBoard';
import type { AppState } from './types';

const root = document.getElementById('root');
if (!root) throw new Error('Root element missing');

const store = new Store();

const render = (state: AppState): void => {
  clear(root);
  const shell = h('main', 'app-shell');
  shell.dataset.theme = state.preferences.darkMode ? 'dark' : 'light';
  const selected = store.getSelectedHackathon();

  shell.append(renderHero(state.preferences.darkMode));
  shell.append(renderAnalyticsDashboard(state.hackathons));
  shell.append(renderHackathonCRM({
    hackathons: state.hackathons,
    preferences: state.preferences,
    onAdd: () => store.addHackathon(),
    onDelete: (id) => store.deleteHackathon(id),
    onSelect: (id) => store.updatePreferences({ selectedHackathonId: id }),
    onUpdate: (id, key, value) => store.updateHackathon(id, key, value),
    onPreferenceChange: (updates) => store.updatePreferences(updates),
  }));

  const detailGrid = h('div', 'detail-grid');
  detailGrid.append(
    renderProjectPanel(
      selected,
      (projectUpdates) => selected ? store.updateSelected({ project: { ...selected.project, ...projectUpdates } }) : undefined,
      (notes) => store.updateSelected({ notes }),
    ),
    renderTaskBoard(selected, (tasks) => store.updateSelected({ tasks })),
  );
  shell.append(detailGrid);
  shell.append(renderImportExport(state, (incomingState) => store.setState({ ...incomingState, preferences: { ...state.preferences, ...incomingState.preferences } })));
  root.append(shell);
};

const renderHero = (darkMode: boolean): HTMLElement => {
  const hero = h('header', 'hero');
  hero.innerHTML = `<div><p class="eyebrow">Frontend-only personal OS</p><h1>HackTrack Lite</h1><p>Track hackathons, ideas, deadlines, submissions, tasks, notes, and outcomes from one local-first dashboard.</p></div>`;
  const toggle = h('button', 'secondary-button', `${darkMode ? icons.sun : icons.moon} ${darkMode ? 'Light mode' : 'Dark mode'}`);
  toggle.addEventListener('click', () => store.updatePreferences({ darkMode: !darkMode }));
  hero.append(toggle);
  return hero;
};

store.subscribe(render);
