import ThemeToggle from './ThemeToggle.jsx';

export default function Header({ pending }) {
  return (
    <header className="header">
      <div>
        <h1>Task Dashboard</h1>
        <p>
          {pending === 0
            ? 'Nothing is waiting on you.'
            : `${pending} ${pending === 1 ? 'task' : 'tasks'} still to do.`}
        </p>
      </div>
      <ThemeToggle />
    </header>
  );
}
