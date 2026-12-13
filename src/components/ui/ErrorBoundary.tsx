import { Component, type ErrorInfo, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('PharmaCalc Pro UI Error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#080C12] text-slate-100 p-6">
          <div className="max-w-md rounded-xl border border-rose-500/40 bg-[#0E141D] p-6 space-y-3">
            <h1 className="text-lg font-bold text-rose-400">Something went wrong</h1>
            <p className="text-xs text-slate-300">{this.state.message || 'An unexpected error occurred.'}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-teal-600 px-4 py-2 text-xs font-semibold text-white hover:bg-teal-500"
            >
              Reload PharmaCalc Pro
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
