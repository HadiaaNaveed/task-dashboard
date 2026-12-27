import { Component } from 'react';

const STORAGE_KEY = 'td.logs';
const MAX_LOGS = 50;

export default class ActivityLogger extends Component {
  constructor(props) {
    super(props);
    this.state = { logs: [], toast: '', loaded: false };
    this.toastTimer = null;
  }

  // Runs once after the first render: load saved logs and subscribe to events.
  componentDidMount() {
    let saved = [];
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(parsed)) saved = parsed;
    } catch {
      saved = [];
    }
    this.setState({ logs: saved, loaded: true });
    window.addEventListener('keydown', this.handleKeyDown);
  }

  // Runs after every update: record new events, save logs, show a toast.
  componentDidUpdate(prevProps, prevState) {
    const { event } = this.props;

    // The guard stops setState from looping forever.
    if (event && event.id !== prevProps.event?.id) {
      this.setState((state) => ({
        logs: [event, ...state.logs].slice(0, MAX_LOGS),
        toast: event.message,
      }));
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(this.dismissToast, 2500);
    }

    if (this.state.loaded && prevState.logs !== this.state.logs) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state.logs));
      } catch {
        // Saving is optional; the on-screen log still works.
      }
    }
  }

  // Runs before removal: clear the timer and remove the global listener.
  componentWillUnmount() {
    clearTimeout(this.toastTimer);
    window.removeEventListener('keydown', this.handleKeyDown);
  }

  handleKeyDown = (e) => {
    if (e.key === 'Escape') this.dismissToast();
  };

  dismissToast = () => this.setState({ toast: '' });

  clearLogs = () => this.setState({ logs: [] });

  render() {
    const { logs, toast } = this.state;

    return (
      <div className="logger">
        {logs.length > 0 ? (
          <>
            <ul>
              {logs.map((log) => (
                <li key={log.id}>
                  <span>{log.message}</span>
                  <time dateTime={new Date(log.time).toISOString()}>
                    {new Date(log.time).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                  </time>
                </li>
              ))}
            </ul>
            <button type="button" className="ghost" onClick={this.clearLogs}>Clear log</button>
          </>
        ) : (
          <p className="empty">Your actions will appear here.</p>
        )}
        <div role="status" aria-live="polite">
          {toast && <div className="toast">{toast}</div>}
        </div>
      </div>
    );
  }
}
