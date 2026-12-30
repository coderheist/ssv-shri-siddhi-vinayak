import { Component } from 'react';

// Without this, any render/runtime error unmounts the whole React tree and the
// user sees a blank white page. This keeps a readable, recoverable state instead,
// and logs the real error so it can be diagnosed (e.g. from a phone).
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Surface it for anyone inspecting the console on the failing device.
    console.error('App crashed:', error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: '#0B1F33', color: '#F4F3F0', fontFamily: 'Manrope, system-ui, sans-serif', textAlign: 'center' }}>
        <div style={{ maxWidth: 420 }}>
          <h1 style={{ fontSize: 24, fontWeight: 800, marginBottom: 12 }}>Something went wrong</h1>
          <p style={{ opacity: 0.8, marginBottom: 20, lineHeight: 1.5 }}>
            The page hit an error. Please reload. If it keeps happening, call us at +91&nbsp;92197&nbsp;92647.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            style={{ minHeight: 48, padding: '0 24px', borderRadius: 4, border: 'none', background: '#F26A1B', color: '#0B1F33', fontWeight: 700, fontSize: 15, cursor: 'pointer' }}
          >
            Reload
          </button>
        </div>
      </div>
    );
  }
}
