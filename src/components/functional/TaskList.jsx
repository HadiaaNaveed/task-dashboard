import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, hasAnyTasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <p className="empty">
        {hasAnyTasks ? 'No tasks match these filters.' : 'No tasks yet. Add your first one above.'}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
