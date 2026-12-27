const STATUSES = ['all', 'pending', 'completed'];
const PRIORITIES = ['all', 'high', 'medium', 'low'];
const capitalize = (s) => s[0].toUpperCase() + s.slice(1);

export default function FilterBar({ status, priority, onStatusChange, onPriorityChange }) {
  return (
    <div className="filters">
      <div className="segmented" role="group" aria-label="Filter by status">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            className={status === s ? 'active' : ''}
            aria-pressed={status === s}
            onClick={() => status !== s && onStatusChange(s)}
          >
            {capitalize(s)}
          </button>
        ))}
      </div>
      <label>
        Priority{' '}
        <select value={priority} onChange={(e) => onPriorityChange(e.target.value)}>
          {PRIORITIES.map((p) => (
            <option key={p} value={p}>{capitalize(p)}</option>
          ))}
        </select>
      </label>
    </div>
  );
}
