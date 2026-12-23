import { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    message: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message || 'Unexpected rendering error.' };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Champion Job-Change & CRM Enrichment Tracker ErrorBoundary caught:', error, info);
  }

  private handleReload = (): void => {
    this.setState({ hasError: false, message: '' });
    window.location.reload();
  };

  public render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0A0A0A] text-white flex items-center justify-center p-8">
          <div className="glass-overlay rounded-2xl p-8 max-w-md w-full text-center space-y-5">
            <div className="w-12 h-12 rounded-full bg-[#FB7185]/15 ring-1 ring-[#FB7185]/30 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-5 h-5 text-[#FB7185]" />
            </div>
            <div className="space-y-2">
              <h1 className="text-xl font-semibold tracking-tight">
                Signal Deck Encountered an Issue
              </h1>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">{this.state.message}</p>
            </div>
            <button
              type="button"
              onClick={this.handleReload}
              className="btn-primary-pill px-5 py-2.5 text-sm inline-flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reload Workspace
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

