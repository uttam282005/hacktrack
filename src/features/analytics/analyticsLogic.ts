import type { Hackathon, ResultStatus } from '../../types';

export const getAnalytics = (hackathons: Hackathon[]) => {
  const activeStatuses = new Set(['Registered', 'Building']);
  const resultCounts = hackathons.reduce<Record<ResultStatus, number>>(
    (counts, hackathon) => {
      counts[hackathon.result] += 1;
      return counts;
    },
    { Pending: 0, Rejected: 0, Finalist: 0, Winner: 0 },
  );

  const participationByMonth = hackathons.reduce<Record<string, number>>((counts, hackathon) => {
    const sourceDate = hackathon.createdAt || hackathon.registrationDeadline || hackathon.submissionDeadline;
    const month = sourceDate ? sourceDate.slice(0, 7) : 'Unscheduled';
    counts[month] = (counts[month] ?? 0) + 1;
    return counts;
  }, {});

  return {
    total: hackathons.length,
    active: hackathons.filter((hackathon) => activeStatuses.has(hackathon.status)).length,
    submitted: hackathons.filter((hackathon) => ['Submitted', 'Judging', 'Finished'].includes(hackathon.status)).length,
    wins: resultCounts.Winner,
    finalists: resultCounts.Finalist,
    resultCounts,
    participationByMonth,
  };
};
