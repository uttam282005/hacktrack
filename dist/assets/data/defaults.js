export const emptyProject = () => ({
    name: '',
    description: '',
    githubUrl: '',
    demoUrl: '',
    presentationUrl: '',
    videoUrl: '',
    status: 'Idea',
});
export const createHackathon = () => {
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
export const defaultPreferences = {
    selectedView: 'All',
    search: '',
    statusFilter: 'All',
    resultFilter: 'All',
    sortKey: 'submissionDeadline',
    sortDirection: 'asc',
    darkMode: true,
    selectedHackathonId: null,
};
export const initialState = {
    hackathons: [],
    preferences: defaultPreferences,
};
//# sourceMappingURL=defaults.js.map