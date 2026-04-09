import * as React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    (this as any).state = {
      hasError: false,
      error: null
    };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if ((this as any).state.hasError) {
      return (
        <div className="min-h-screen bg-brand-dark flex items-center justify-center p-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-500/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-md w-full bg-brand-card/80 backdrop-blur-3xl border border-zinc-800/40 p-10 rounded-[3rem] shadow-2xl text-center relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-8">
              <AlertCircle className="w-8 h-8 text-red-500" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4 tracking-tight">System Error</h2>
            <p className="text-zinc-500 mb-10 text-sm leading-relaxed font-medium">
              The application encountered an unexpected state. Our automated systems have been notified.
              {(this as any).state.error && (
                <span className="block mt-4 p-3 bg-zinc-950 rounded-xl font-mono text-[10px] text-red-500/60 truncate border border-red-500/10">
                  {(this as any).state.error.message}
                </span>
              )}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="w-full bg-white hover:bg-zinc-100 text-zinc-900 font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-xl shadow-white/5"
            >
              <RefreshCcw className="w-4 h-4" />
              Re-initialize Application
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
