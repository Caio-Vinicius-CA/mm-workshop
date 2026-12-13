import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";
import { useWorkshopStore } from "../../store/useWorkshopStore";

export function FeedbackBanner() {
  const feedback = useWorkshopStore((s) => s.feedback);
  const clearFeedback = useWorkshopStore((s) => s.clearFeedback);

  if (!feedback) return null;

  const styles = {
    success: {
      container: "border-emerald-500/50 bg-emerald-950/90 text-emerald-100",
      icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />,
    },
    error: {
      container: "border-rose-500/60 bg-rose-950/90 text-rose-100",
      icon: <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400" />,
    },
    info: {
      container: "border-sky-500/50 bg-slate-900/90 text-slate-100",
      icon: <Info className="h-5 w-5 shrink-0 text-sky-400" />,
    },
  }[feedback.type];

  return (
    <div
      role="status"
      className={`pointer-events-auto absolute bottom-8 left-0 flex max-w-xl items-center gap-3 rounded-xl border px-4 py-3 shadow-xl backdrop-blur-md transition-all ${styles.container}`}
    >
      {styles.icon}
      <p className="flex-1 text-sm leading-snug">{feedback.message}</p>
      <button
        type="button"
        onClick={clearFeedback}
        aria-label="Fechar aviso"
        className="rounded-lg p-1 opacity-70 transition hover:bg-white/10 hover:opacity-100"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}
