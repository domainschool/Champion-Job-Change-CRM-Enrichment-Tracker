import { CheckCircle2, Info, ShieldAlert, Sparkles } from 'lucide-react';
import { ToastMessage } from '../hooks/useChampionEngine';

interface ToastStackProps {
  toasts: ToastMessage[];
}

export function ToastStack({ toasts }: ToastStackProps) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col gap-2.5 pointer-events-none">
      {toasts.map((toast) => {
        const icon =
          toast.tone === 'emerald' ? (
            <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
          ) : toast.tone === 'rose' ? (
            <ShieldAlert className="w-4 h-4 text-[#FB7185] shrink-0" />
          ) : toast.tone === 'amber' ? (
            <Info className="w-4 h-4 text-[#FBBF24] shrink-0" />
          ) : (
            <Sparkles className="w-4 h-4 text-[#818CF8] shrink-0" />
          );

        const ring =
          toast.tone === 'emerald'
            ? 'ring-[#34D399]/25'
            : toast.tone === 'rose'
              ? 'ring-[#FB7185]/25'
              : toast.tone === 'amber'
                ? 'ring-[#FBBF24]/25'
                : 'ring-[#818CF8]/25';

        return (
          <div
            key={toast.id}
            className={`glass-overlay rounded-full px-4 py-2.5 flex items-center gap-2.5 text-[13px] text-white ring-1 ${ring} animate-fade-up`}
          >
            {icon}
            <span>{toast.title}</span>
          </div>
        );
      })}
    </div>
  );
}

