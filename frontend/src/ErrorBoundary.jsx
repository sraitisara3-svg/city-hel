import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex items-center justify-center min-h-screen bg-red-50">
          <div className="text-center">
            <h1 className="text-4xl font-black text-red-600 mb-4">⚠️ Erreur</h1>
            <p className="text-slate-600 mb-6">Une erreur est survenue. Essayez de rafraîchir la page.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 transition-all"
            >
              Rafraîchir
            </button>
            <details className="mt-6 text-left max-w-md mx-auto p-4 bg-red-100 rounded-lg">
              <summary className="cursor-pointer font-bold text-red-800">Détails de l'erreur</summary>
              <pre className="mt-2 text-xs text-red-700 overflow-auto">{this.state.error?.toString()}</pre>
            </details>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
