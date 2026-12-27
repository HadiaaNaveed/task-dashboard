import { useCallback, useMemo, useState } from 'react';
import ActivityLogger from './components/class/ActivityLogger.jsx';
import CardWrapper from './components/functional/CardWrapper.jsx';
import FilterBar from './components/functional/FilterBar.jsx';
import Header from './components/functional/Header.jsx';
import MetricsSummary from './components/functional/MetricsSummary.jsx';
import TaskForm from './components/functional/TaskForm.jsx';
import TaskList from './components/functional/TaskList.jsx';
import useDocumentTitle from './hooks/useDocumentTitle.js';
import useLocalStorage from './hooks/useLocalStorage.js';

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function App() {
  const [tasks, setTasks] = useLocalStorage('td.tasks', []);
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [lastEvent, setLastEvent] = useState(null);
  const [isLogging, setIsLogging] = useState(true);

  const recordEvent = useCallback((message) => {
    setLastEvent({ id: createId(), message, time: Date.now() });
  }, []);

  const addTask = useCallback(
    ({ title, priority }) => {
      setTasks((current) => [{ id: createId(), title, priority, completed: false }, ...current]);
      recordEvent(`Added "${title}"`);
    },
    [setTasks, recordEvent]
  );

  const toggleTask = useCallback(
    (task) => {
      setTasks((current) =>
        current.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t))
      );
      recordEvent(`${task.completed ? 'Reopened' : 'Completed'} "${task.title}"`);
    },
    [setTasks, recordEvent]
  );

  const deleteTask = useCallback(
    (task) => {
      setTasks((current) => current.filter((t) => t.id !== task.id));
      recordEvent(`Deleted "${task.title}"`);
    },
    [setTasks, recordEvent]
  );

  const changeStatus = useCallback(
    (value) => {
      setStatusFilter(value);
      recordEvent(`Status filter set to ${value}`);
    },
    [recordEvent]
  );

  const changePriority = useCallback(
    (value) => {
      setPriorityFilter(value);
      recordEvent(`Priority filter set to ${value}`);
    },
    [recordEvent]
  );

  // Recalculated only when the tasks or a filter change.
  const visibleTasks = useMemo(
    () =>
      tasks.filter((task) => {
        const statusOk =
          statusFilter === 'all' || (statusFilter === 'completed') === task.completed;
        const priorityOk = priorityFilter === 'all' || task.priority === priorityFilter;
        return statusOk && priorityOk;
      }),
    [tasks, statusFilter, priorityFilter]
  );

  const metrics = useMemo(() => {
    const completed = tasks.filter((t) => t.completed).length;
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
      highPending: tasks.filter((t) => !t.completed && t.priority === 'high').length,
    };
  }, [tasks]);

  useDocumentTitle(
    metrics.pending > 0 ? `(${metrics.pending} pending) Task Dashboard` : 'Task Dashboard'
  );

  return (
    <div className="app">
      <Header pending={metrics.pending} />
      <MetricsSummary {...metrics} />

      <main className="layout">
        <div className="column">
          <CardWrapper title="New task">
            <TaskForm onAddTask={addTask} />
          </CardWrapper>

          <CardWrapper title="Tasks">
            <FilterBar
              status={statusFilter}
              priority={priorityFilter}
              onStatusChange={changeStatus}
              onPriorityChange={changePriority}
            />
            <TaskList
              tasks={visibleTasks}
              hasAnyTasks={tasks.length > 0}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          </CardWrapper>
        </div>

        <CardWrapper
          title="Activity log"
          action={
            <button type="button" className="ghost" onClick={() => setIsLogging((v) => !v)}>
              {isLogging ? 'Pause logging' : 'Resume logging'}
            </button>
          }
        >
          {/* Pausing unmounts the class component, which runs componentWillUnmount. */}
          {isLogging ? (
            <ActivityLogger event={lastEvent} />
          ) : (
            <p className="empty">Logging is paused. Actions are not recorded until you resume.</p>
          )}
        </CardWrapper>
      </main>
    </div>
  );
}
