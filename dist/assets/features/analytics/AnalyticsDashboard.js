import { h } from '../../shared/dom';
import { getAnalytics } from './analyticsLogic';
export const renderAnalyticsDashboard = (hackathons) => {
    const analytics = getAnalytics(hackathons);
    const section = h('section', 'panel analytics-panel');
    section.innerHTML = `<div class="panel-heading"><div><p class="eyebrow">Analytics</p><h2>Command center</h2></div></div>`;
    const metrics = h('div', 'metric-grid');
    [
        ['Total Hackathons', analytics.total],
        ['Active Hackathons', analytics.active],
        ['Submitted Projects', analytics.submitted],
        ['Wins', analytics.wins],
        ['Finalists', analytics.finalists],
    ].forEach(([label, value]) => {
        const card = h('div', 'metric-card');
        card.innerHTML = `<span>${label}</span><strong>${value}</strong>`;
        metrics.append(card);
    });
    section.append(metrics);
    const chartGrid = h('div', 'chart-grid');
    chartGrid.append(renderBarChart('Participation over time', analytics.participationByMonth));
    chartGrid.append(renderBarChart('Results distribution', analytics.resultCounts));
    section.append(chartGrid);
    return section;
};
const renderBarChart = (title, values) => {
    const card = h('div', 'chart-card');
    card.append(h('h3', undefined, title));
    const list = h('div', 'bar-list');
    const entries = Object.entries(values);
    const max = Math.max(1, ...Object.values(values));
    if (entries.length === 0)
        list.append(h('p', 'muted', 'No hackathons yet.'));
    entries.forEach(([label, count]) => {
        const row = h('div', 'bar-row');
        row.innerHTML = `<span>${label}</span><div class="bar-track"><div class="bar-fill result-${label.toLowerCase()}" style="width:${(count / max) * 100}%"></div></div><strong>${count}</strong>`;
        list.append(row);
    });
    card.append(list);
    return card;
};
//# sourceMappingURL=AnalyticsDashboard.js.map