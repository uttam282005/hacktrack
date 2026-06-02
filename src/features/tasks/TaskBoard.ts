import type { Hackathon, Task, TaskStatus } from '../../types';
import { taskStatuses } from '../../types';
import { h } from '../../shared/dom';
import { icons } from '../../shared/icons';

export const renderTaskBoard = (hackathon: Hackathon | null, onTasksChange: (tasks: Task[]) => void): HTMLElement => {
  const section = h('section', 'panel task-panel');
  if (!hackathon) {
    section.append(h('p', 'muted', 'Task board appears after selecting a hackathon.'));
    return section;
  }
  section.innerHTML = `<div class="panel-heading"><div><p class="eyebrow">Task Tracker</p><h2>Kanban board</h2></div></div>`;
  const board = h('div', 'kanban');
  taskStatuses.forEach((status) => board.append(column(status, hackathon, onTasksChange)));
  section.append(board);
  return section;
};

const column = (status: TaskStatus, hackathon: Hackathon, onTasksChange: (tasks: Task[]) => void): HTMLElement => {
  const col = h('div', 'kanban-column');
  col.addEventListener('dragover', (event) => event.preventDefault());
  col.addEventListener('drop', (event) => {
    const id = event.dataTransfer?.getData('text/plain');
    if (!id) return;
    onTasksChange(hackathon.tasks.map((task) => (task.id === id ? { ...task, status } : task)));
  });
  const header = h('div', 'kanban-header');
  header.append(h('h3', undefined, status));
  const add = h('button', 'icon-button', icons.add);
  add.addEventListener('click', () => onTasksChange([...hackathon.tasks, { id: crypto.randomUUID(), title: 'New task', status, dueDate: '' }]));
  header.append(add);
  col.append(header);
  hackathon.tasks.filter((task) => task.status === status).forEach((task) => col.append(taskCard(task, hackathon, onTasksChange)));
  return col;
};

const taskCard = (task: Task, hackathon: Hackathon, onTasksChange: (tasks: Task[]) => void): HTMLElement => {
  const card = h('article', 'task-card');
  card.draggable = true;
  card.addEventListener('dragstart', (event) => event.dataTransfer?.setData('text/plain', task.id));
  const title = h('input');
  title.value = task.title;
  title.addEventListener('input', () => update(task.id, { title: title.value }, hackathon, onTasksChange));
  const due = h('input');
  due.type = 'date';
  due.value = task.dueDate;
  due.addEventListener('input', () => update(task.id, { dueDate: due.value }, hackathon, onTasksChange));
  const del = h('button', 'danger-icon', icons.delete);
  del.addEventListener('click', () => onTasksChange(hackathon.tasks.filter((item) => item.id !== task.id)));
  card.append(title, due, del);
  return card;
};

const update = (id: string, updates: Partial<Task>, hackathon: Hackathon, onTasksChange: (tasks: Task[]) => void): void => {
  onTasksChange(hackathon.tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)));
};
