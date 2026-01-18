
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

// Fix: Use React.Component explicitly to ensure inheritance of props and state is correctly recognized by TypeScript
export class ErrorBoundary extends React.Component<Props, State> {
  // Fix: Initialize state as a class property to ensure the 'state' property is explicitly defined on the class
  public state: State = {
    hasError: false,
    error: null
  };

  constructor(props: Props) {
    super(props);
  }

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    // Fix: Access state through 'this.state' which is now correctly recognized
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
          <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-red-100 p-8 text-center animate-fade-in">
            <div className="mb-6 flex justify-center">
              <div className="bg-red-50 p-4 rounded-full">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mb-2">Something went wrong</h1>
            <p className="text-slate-500 mb-6 text-sm">
              We encountered an unexpected error. Please try reloading the page.
            </p>
            {/* Fix: Accessing error property from explicitly typed state */}
            {this.state.error && (
               <div className="mb-6 p-3 bg-slate-100 rounded text-xs text-left overflow-auto max-h-32 text-slate-600 font-mono border border-slate-200">
                 {/* Fix: Ensuring state error is treated as a valid object */}
                 {this.state.error.toString()}
               </div>
            )}
            <button
              onClick={this.handleReload}
              className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all shadow-md hover:shadow-lg"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    // Fix: Access props through 'this.props' which is now correctly recognized via React.Component inheritance
    return this.props.children;
  }
}
