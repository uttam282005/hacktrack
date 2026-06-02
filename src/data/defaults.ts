import type { AppState, Hackathon, Project, UiPreferences } from '../types';

export const emptyProject = (): Project => ({
  name: '',
  description: '',
  githubUrl: '',
  demoUrl: '',
  presentationUrl: '',
  videoUrl: '',
  status: 'Idea',
});

export const createHackathon = (): Hackathon => {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    name: 'New hackathon',
    organizer: '',
    website: '',
    prizePool: '',
    registrationDeadline: '',
    submissionDeadline: '',
    status: 'Interested',
    projectIdea: '',
    result: 'Pending',
    notes: '',
    project: emptyProject(),
    tasks: [],
    createdAt: now,
    updatedAt: now,
  };
};

export const defaultPreferences: UiPreferences = {
  selectedView: 'All',
  search: '',
  statusFilter: 'All',
  resultFilter: 'All',
  sortKey: 'submissionDeadline',
  sortDirection: 'asc',
  darkMode: true,
  selectedHackathonId: null,
};

export const initialState: AppState = {
  hackathons: [],
  preferences: defaultPreferences,
};
