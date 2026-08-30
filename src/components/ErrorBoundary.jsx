import { Component } from 'react';

/**
 * Global error boundary — catches render errors and shows a branded
 * recovery screen instead of a white page.
 */
export default class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('Summer Escape error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <section style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', paddingTop: 'var(--nav-h)' }}>
          <div className="container text-center">
            <span className="ms ms-fill" style={{ fontSize: 56, color: 'var(--primary)' }}>travel_explore</span>
            <h1 className="font-headline-lg" style={{ marginTop: 16 }}>Something Went Off-Route</h1>
            <p className="text-muted" style={{ maxWidth: 440, margin: '14px auto 0' }}>
              An unexpected hiccup — our travel designers have been notified. Please try again.
            </p>
            <button
              className="btn btn-primary"
              style={{ marginTop: 28 }}
              onClick={() => window.location.reload()}
            >
              <span className="ms">refresh</span> Reload Page
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}
