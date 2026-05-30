import React from 'react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public props: Readonly<ErrorBoundaryProps>;
  public state: Readonly<ErrorBoundaryState> = { hasError: false, error: null };

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.props = props;
  }


  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary] Uncaught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="min-h-screen flex items-center justify-center bg-bg-main p-8">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md text-center border border-dusty-rose/10">
            <div className="text-5xl mb-4">😵</div>
            <h1 className="text-2xl font-black text-text-main mb-2">Có lỗi xảy ra</h1>
            <p className="text-text-sub text-sm mb-6">
              {this.state.error?.message ?? 'Ứng dụng gặp lỗi không mong đợi.'}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="bg-dusty-rose text-white font-black px-6 py-3 rounded-xl shadow-lg shadow-dusty-rose/30 hover:bg-dusty-rose/90 transition-all active:scale-[0.98]"
            >
              Tải lại trang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
