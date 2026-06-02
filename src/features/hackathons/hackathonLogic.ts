import type { Hackathon, HackathonStatus, ResultStatus, SavedView, SortDirection } from '../../types';

const dayInMs = 86_400_000;

export const daysUntil = (date: string): number | null => {
  if (!date) return null;
  const target = new Date(date);
  if (Number.isNaN(target.getTime())) return null;
  const today = new Date();
  target.setHours(23, 59, 59, 999);
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / dayInMs);
};

export type Urgency = 'none' | 'overdue' | 'day' | 'three' | 'seven';

export const getUrgency = (date: string): Urgency => {
  const days = daysUntil(date);
  if (days === null) return 'none';
  if (days < 0) return 'overdue';
  if (days <= 1) return 'day';
  if (days <= 3) return 'three';
  if (days <= 7) return 'seven';
  return 'none';
};

const isUpcoming = (hackathon: Hackathon) => {
  const registration = daysUntil(hackathon.registrationDeadline);
  const submission = daysUntil(hackathon.submissionDeadline);
  return [registration, submission].some((days) => days !== null && days >= 0 && days <= 14);
};

const viewPredicates: Record<SavedView, (hackathon: Hackathon) => boolean> = {
  All: () => true,
  Upcoming: isUpcoming,
  Active: (hackathon) => ['Registered', 'Building'].includes(hackathon.status),
  Submitted: (hackathon) => ['Submitted', 'Judging'].includes(hackathon.status) && hackathon.result === 'Pending',
  Winners: (hackathon) => ['Finalist', 'Winner'].includes(hackathon.result),
  Archived: (hackathon) => hackathon.status === 'Finished',
};

export interface HackathonFilterOptions {
  selectedView: SavedView;
  search: string;
  statusFilter: HackathonStatus | 'All';
  resultFilter: ResultStatus | 'All';
  sortKey: keyof Hackathon;
  sortDirection: SortDirection;
}

export const filterAndSortHackathons = (hackathons: Hackathon[], options: HackathonFilterOptions): Hackathon[] => {
  const query = options.search.trim().toLowerCase();

  return [...hackathons]
    .filter(viewPredicates[options.selectedView])
    .filter((hackathon) => (options.statusFilter === 'All' ? true : hackathon.status === options.statusFilter))
    .filter((hackathon) => (options.resultFilter === 'All' ? true : hackathon.result === options.resultFilter))
    .filter((hackathon) => {
      if (!query) return true;
      return [
        hackathon.name,
        hackathon.organizer,
        hackathon.website,
        hackathon.prizePool,
        hackathon.projectIdea,
        hackathon.result,
        hackathon.notes,
        hackathon.project.name,
        hackathon.project.description,
      ]
        .join(' ')
        .toLowerCase()
        .includes(query);
    })
    .sort((a, b) => {
      const aValue = String(a[options.sortKey] ?? '').toLowerCase();
      const bValue = String(b[options.sortKey] ?? '').toLowerCase();
      const result = aValue.localeCompare(bValue, undefined, { numeric: true });
      return options.sortDirection === 'asc' ? result : -result;
    });
};

export const deadlineLabel = (date: string): string => {
  const days = daysUntil(date);
  if (days === null) return 'No date';
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return 'Due today';
  if (days === 1) return '1 day left';
  return `${days} days left`;
};
