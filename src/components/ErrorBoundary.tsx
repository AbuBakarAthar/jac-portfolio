import React from 'react';

interface State {
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // also log the error to the console
    // eslint-disable-next-line no-console
    console.error('Unhandled error caught by ErrorBoundary:', error, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-red-50 text-red-900">
          <div className="max-w-3xl bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6">
            <h2 className="text-2xl font-bold mb-4">Application Error</h2>
            <pre className="whitespace-pre-wrap text-sm">{String(this.state.error.stack || this.state.error.message)}</pre>
          </div>
        </div>
      );
    }

    return this.props.children as React.ReactElement;
  }
}
