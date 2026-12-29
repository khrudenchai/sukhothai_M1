import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Home, RotateCcw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
  onResetHome?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('UI ErrorBoundary caught:', error, info);
  }

  private handleReload = () => {
    this.setState({ hasError: false });
    if (this.props.onResetHome) {
      this.props.onResetHome();
    } else {
      window.location.reload();
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full rounded-[28px] border border-black/[0.08] bg-white p-8 text-center shadow-[0_12px_36px_rgba(0,0,0,0.05)] space-y-5">
            <h2 className="font-display text-xl font-bold text-[#1D1D1F]">
              เกิดข้อผิดพลาดในการแสดงผลหน้านี้
            </h2>
            <p className="text-sm text-[#515154] leading-relaxed">
              ระบบพบปัญหาชั่วคราว กรุณากดปุ่มด้านล่างเพื่อลองเปิดใหม่อีกครั้ง ข้อมูลความก้าวหน้าของคุณยังคงถูกบันทึกไว้
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReload}
                className="h-11 px-5 rounded-full bg-[#0071E3] text-white text-sm font-semibold hover:bg-[#0077ED] inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ลองใหม่</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="h-11 px-5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-sm font-semibold hover:bg-[#E8E8ED] inline-flex items-center gap-2 cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>โหลดหน้าใหม่</span>
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
