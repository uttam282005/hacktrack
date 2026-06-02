import { hackathonStatuses, resultStatuses } from '../../types';
import { h } from '../../shared/dom';
import { icons } from '../../shared/icons';
import { deadlineLabel, filterAndSortHackathons, getUrgency } from './hackathonLogic';
const views = ['All', 'Upcoming', 'Active', 'Submitted', 'Winners', 'Archived'];
const sortableFields = [
    { label: 'Name', value: 'name' }, { label: 'Organizer', value: 'organizer' },
    { label: 'Registration deadline', value: 'registrationDeadline' }, { label: 'Submission deadline', value: 'submissionDeadline' },
    { label: 'Status', value: 'status' }, { label: 'Result', value: 'result' },
];
export const renderHackathonCRM = (props) => {
    const section = h('section', 'panel crm-panel');
    const heading = h('div', 'panel-heading crm-heading');
    heading.innerHTML = `<div><p class="eyebrow">Hackathon CRM</p><h2>Pipeline</h2></div>`;
    const add = h('button', 'primary-button', `${icons.add} Add hackathon`);
    add.addEventListener('click', props.onAdd);
    heading.append(add);
    section.append(heading, renderViews(props), renderToolbar(props), renderTable(props));
    return section;
};
const renderViews = ({ preferences, onPreferenceChange }) => {
    const wrapper = h('div', 'saved-views');
    views.forEach((view) => {
        const button = h('button', preferences.selectedView === view ? 'view-pill active' : 'view-pill', view);
        button.addEventListener('click', () => onPreferenceChange({ selectedView: view }));
        wrapper.append(button);
    });
    return wrapper;
};
const renderToolbar = ({ preferences, onPreferenceChange }) => {
    const toolbar = h('div', 'toolbar');
    const search = h('input');
    search.placeholder = 'Search hackathons, notes, ideas...';
    search.value = preferences.search;
    search.addEventListener('input', () => onPreferenceChange({ search: search.value }));
    toolbar.append(search);
    toolbar.append(selectControl(['All', ...hackathonStatuses], preferences.statusFilter, (value) => onPreferenceChange({ statusFilter: value })));
    toolbar.append(selectControl(['All', ...resultStatuses], preferences.resultFilter, (value) => onPreferenceChange({ resultFilter: value })));
    toolbar.append(selectControl(sortableFields.map((field) => field.label), sortableFields.find((field) => field.value === preferences.sortKey)?.label ?? 'Name', (label) => {
        const field = sortableFields.find((item) => item.label === label);
        if (field)
            onPreferenceChange({ sortKey: field.value });
    }));
    const sortButton = h('button', 'icon-button', preferences.sortDirection === 'asc' ? icons.sortAsc : icons.sortDesc);
    sortButton.addEventListener('click', () => onPreferenceChange({ sortDirection: preferences.sortDirection === 'asc' ? 'desc' : 'asc' }));
    toolbar.append(sortButton);
    return toolbar;
};
const renderTable = (props) => {
    const visible = filterAndSortHackathons(props.hackathons, props.preferences);
    const wrap = h('div', 'table-wrap');
    const table = h('table', 'crm-table');
    table.innerHTML = '<thead><tr><th>Hackathon Name</th><th>Organizer</th><th>Website</th><th>Prize Pool</th><th>Registration Deadline</th><th>Submission Deadline</th><th>Status</th><th>Project Idea</th><th>Result</th><th>Notes</th><th></th></tr></thead>';
    const tbody = h('tbody');
    visible.forEach((hackathon) => tbody.append(rowFor(hackathon, props)));
    if (visible.length === 0) {
        const row = h('tr');
        const cell = h('td', 'empty-row', 'No hackathons match this view. Add one or adjust filters.');
        cell.colSpan = 11;
        row.append(cell);
        tbody.append(row);
    }
    table.append(tbody);
    wrap.append(table);
    return wrap;
};
const rowFor = (hackathon, props) => {
    const row = h('tr', props.preferences.selectedHackathonId === hackathon.id ? 'selected' : undefined);
    row.addEventListener('click', () => props.onSelect(hackathon.id));
    row.append(editable(hackathon.name, (v) => props.onUpdate(hackathon.id, 'name', v)), editable(hackathon.organizer, (v) => props.onUpdate(hackathon.id, 'organizer', v)), editable(hackathon.website, (v) => props.onUpdate(hackathon.id, 'website', v)), editable(hackathon.prizePool, (v) => props.onUpdate(hackathon.id, 'prizePool', v)), dateCell(hackathon.registrationDeadline, (v) => props.onUpdate(hackathon.id, 'registrationDeadline', v)), dateCell(hackathon.submissionDeadline, (v) => props.onUpdate(hackathon.id, 'submissionDeadline', v)), selectCell(hackathonStatuses, hackathon.status, (v) => props.onUpdate(hackathon.id, 'status', v)), editable(hackathon.projectIdea, (v) => props.onUpdate(hackathon.id, 'projectIdea', v)), selectCell(resultStatuses, hackathon.result, (v) => props.onUpdate(hackathon.id, 'result', v)), editable(hackathon.notes, (v) => props.onUpdate(hackathon.id, 'notes', v)));
    const action = h('td');
    const del = h('button', 'danger-icon', icons.delete);
    del.addEventListener('click', (event) => { event.stopPropagation(); props.onDelete(hackathon.id); });
    action.append(del);
    row.append(action);
    return row;
};
const editable = (value, onChange) => {
    const cell = h('td');
    const input = h('input');
    input.value = value;
    input.addEventListener('input', () => onChange(input.value));
    cell.append(input);
    return cell;
};
const dateCell = (value, onChange) => {
    const cell = h('td', `date-cell urgency-${getUrgency(value)}`);
    const input = h('input');
    input.type = 'date';
    input.value = value;
    input.addEventListener('input', () => onChange(input.value));
    cell.append(input, h('span', undefined, deadlineLabel(value)));
    return cell;
};
const selectCell = (options, value, onChange) => {
    const cell = h('td');
    cell.append(selectControl(options, value, onChange));
    return cell;
};
const selectControl = (options, value, onChange) => {
    const select = h('select');
    options.forEach((option) => {
        const item = h('option', undefined, option);
        item.value = option;
        select.append(item);
    });
    select.value = value;
    select.addEventListener('change', () => onChange(select.value));
    return select;
};
//# sourceMappingURL=HackathonCRM.js.map