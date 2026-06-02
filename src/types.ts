export const hackathonStatuses = [
  'Interested',
  'Registered',
  'Building',
  'Submitted',
  'Judging',
  'Finished',
] as const;

export const resultStatuses = ['Pending', 'Rejected', 'Finalist', 'Winner'] as const;
export const projectStatuses = ['Idea', 'Building', 'Testing', 'Submitted', 'Complete'] as const;
export const taskStatuses = ['Todo', 'In Progress', 'Done'] as const;

export type HackathonStatus = (typeof hackathonStatuses)[number];
export type ResultStatus = (typeof resultStatuses)[number];
export type ProjectStatus = (typeof projectStatuses)[number];
export type TaskStatus = (typeof taskStatuses)[number];

export interface Project {
  name: string;
  description: string;
  githubUrl: string;
  demoUrl: string;
  presentationUrl: string;
  videoUrl: string;
  status: ProjectStatus;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  dueDate: string;
}

export interface Hackathon {
  id: string;
  name: string;
  organizer: string;
  website: string;
  prizePool: string;
  registrationDeadline: string;
  submissionDeadline: string;
  status: HackathonStatus;
  projectIdea: string;
  result: ResultStatus;
  notes: string;
  project: Project;
  tasks: Task[];
  createdAt: string;
  updatedAt: string;
}

export type SavedView = 'All' | 'Upcoming' | 'Active' | 'Submitted' | 'Winners' | 'Archived';
export type SortDirection = 'asc' | 'desc';

export interface UiPreferences {
  selectedView: SavedView;
  search: string;
  statusFilter: HackathonStatus | 'All';
  resultFilter: ResultStatus | 'All';
  sortKey: keyof Hackathon;
  sortDirection: SortDirection;
  darkMode: boolean;
  selectedHackathonId: string | null;
}

export interface AppState {
  hackathons: Hackathon[];
  preferences: UiPreferences;
}

export interface StorageAdapter<T> {
  load(): T;
  save(value: T): void;
  clear(): void;
}
