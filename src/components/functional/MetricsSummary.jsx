export default function MetricsSummary({ total, pending, completed, highPending }) {
  const items = [
    { key: 'total', label: 'Total', value: total },
    { key: 'pending', label: 'Pending', value: pending },
    { key: 'completed', label: 'Completed', value: completed },
    { key: 'high', label: 'High priority open', value: highPending },
  ];
  const percent = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="metrics">
      <dl>
        {items.map((item) => (
          <div key={item.key}>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        ))}
      </dl>
      <label className="progress">
        {percent}% complete
        <progress value={percent} max="100" />
      </label>
    </div>
  );
}
