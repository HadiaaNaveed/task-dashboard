import { memo } from 'react';

// memo + useCallback in App means only the card that changed re-renders.
function TaskCard({ task, onToggle, onDelete }) {
  return (
    <li className={`task ${task.priority} ${task.completed ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task)}
        aria-label={`Mark "${task.title}" as ${task.completed ? 'pending' : 'completed'}`}
      />
      <span className="task-title">{task.title}</span>
      <span className="badge">
        {task.priority === 'high' && '! '}
        {task.priority}
      </span>
      <button type="button" className="ghost" onClick={() => onDelete(task)}>
        Delete
      </button>
    </li>
  );
}

export default memo(TaskCard);
