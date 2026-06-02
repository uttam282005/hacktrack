import type { Hackathon, ProjectStatus } from '../../types';
import { projectStatuses } from '../../types';
import { field, h } from '../../shared/dom';

export const renderProjectPanel = (hackathon: Hackathon | null, onUpdate: (updates: Partial<Hackathon['project']>) => void, onNotesUpdate: (notes: string) => void): HTMLElement => {
  const section = h('section', 'panel detail-panel');
  if (!hackathon) {
    section.append(h('p', 'muted', 'Select a hackathon to manage its project, notes, and task board.'));
    return section;
  }
  const heading = h('div', 'panel-heading');
  const titleBlock = h('div');
  titleBlock.append(h('p', 'eyebrow', 'Project Tracking'), h('h2', undefined, hackathon.name));
  heading.append(titleBlock, h('span', 'status-chip', hackathon.project.status));
  section.append(heading);
  const grid = h('div', 'form-grid');
  grid.append(
    field('Project Name', input(hackathon.project.name, (value) => onUpdate({ name: value }))),
    field('Status', select(projectStatuses, hackathon.project.status, (value) => onUpdate({ status: value as ProjectStatus }))),
    field('Description', textarea(hackathon.project.description, (value) => onUpdate({ description: value }), 4), true),
    field('GitHub URL', input(hackathon.project.githubUrl, (value) => onUpdate({ githubUrl: value }))),
    field('Demo URL', input(hackathon.project.demoUrl, (value) => onUpdate({ demoUrl: value }))),
    field('Presentation URL', input(hackathon.project.presentationUrl, (value) => onUpdate({ presentationUrl: value }))),
    field('Video URL', input(hackathon.project.videoUrl, (value) => onUpdate({ videoUrl: value }))),
    field('Notes', textarea(hackathon.notes, onNotesUpdate, 6, 'Project ideas, sponsor tracks, judge feedback, lessons learned...'), true),
  );
  section.append(grid);
  return section;
};

const input = (value: string, onChange: (value: string) => void): HTMLInputElement => {
  const element = h('input');
  element.value = value;
  element.addEventListener('input', () => onChange(element.value));
  return element;
};

const textarea = (value: string, onChange: (value: string) => void, rows: number, placeholder = ''): HTMLTextAreaElement => {
  const element = h('textarea');
  element.rows = rows;
  element.value = value;
  element.placeholder = placeholder;
  element.addEventListener('input', () => onChange(element.value));
  return element;
};

const select = (options: readonly string[], value: string, onChange: (value: string) => void): HTMLSelectElement => {
  const element = h('select');
  options.forEach((option) => {
    const item = h('option', undefined, option);
    item.value = option;
    element.append(item);
  });
  element.value = value;
  element.addEventListener('change', () => onChange(element.value));
  return element;
};
