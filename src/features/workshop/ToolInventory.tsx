import { Brush, Hand, Wind, Wrench } from "lucide-react";
import type { ToolId } from "../../core/domain/entities";
import { TOOL_LIST } from "../../data/tools";
import { useWorkshopStore } from "../../store/useWorkshopStore";

const TOOL_ICONS: Record<ToolId, React.ReactNode> = {
  none: <Hand className="h-5 w-5" />,
  "phillips-screwdriver": <Wrench className="h-5 w-5" />,
  "antistatic-brush": <Brush className="h-5 w-5" />,
  "air-blower": <Wind className="h-5 w-5" />,
};

export function ToolInventory() {
  const selectedToolId = useWorkshopStore((s) => s.session.selectedToolId);
  const isAnimating = useWorkshopStore((s) => s.isAnimating);
  const selectTool = useWorkshopStore((s) => s.selectTool);

  return (
    <div className="pointer-events-auto flex w-full flex-col items-center gap-2 xl:w-auto xl:shrink-0 xl:justify-self-end">
      <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-2 shadow-2xl backdrop-blur-md">
        {TOOL_LIST.map((tool) => {
          const isActive = selectedToolId === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              disabled={isAnimating}
              onClick={() => selectTool(tool.id)}
              title={tool.description}
              className={`flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium transition-all ${
                isActive
                  ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              } disabled:cursor-not-allowed disabled:opacity-50`}
            >
              {TOOL_ICONS[tool.id]}
              <span>{tool.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
