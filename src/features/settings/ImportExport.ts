import type { AppState } from '../../types';
import { h } from '../../shared/dom';

export const renderImportExport = (state: AppState, onImport: (state: AppState) => void): HTMLElement => {
  const section = h('section', 'panel settings-panel');
  section.innerHTML = `<div><p class="eyebrow">Settings</p><h2>Backup & restore</h2><p class="muted">Export JSON backups or restore from a previous HackTrack Lite backup.</p></div>`;
  const actions = h('div', 'settings-actions');
  const exportButton = h('button', 'secondary-button', 'Export JSON');
  exportButton.addEventListener('click', () => exportJson(state));
  const importLabel = h('label', 'import-button', 'Import JSON');
  const input = h('input');
  input.type = 'file';
  input.accept = 'application/json';
  input.addEventListener('change', () => importJson(input.files?.[0], onImport));
  importLabel.append(input);
  actions.append(exportButton, importLabel);
  section.append(actions);
  return section;
};

const exportJson = (state: AppState): void => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = h('a');
  anchor.href = url;
  anchor.download = `hacktrack-backup-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
};

const importJson = (file: File | undefined, onImport: (state: AppState) => void): void => {
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener('load', () => {
    try {
      const parsed = JSON.parse(String(reader.result)) as AppState;
      if (!Array.isArray(parsed.hackathons) || !parsed.preferences) throw new Error('Invalid HackTrack backup');
      onImport(parsed);
    } catch (error) {
      window.alert(error instanceof Error ? error.message : 'Unable to import JSON backup');
    }
  });
  reader.readAsText(file);
};
