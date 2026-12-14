import { useState } from "react";
import {
  ArrowLeft,
  CheckSquare,
  ClipboardCheck,
  ListChecks,
} from "lucide-react";
import { ACTIVITY_01 } from "../../data/activities";
import { useWorkshopStore } from "../../store/useWorkshopStore";
import { WorkshopCanvas } from "../../three/scene/WorkshopCanvas";
import { ComponentInspector } from "./ComponentInspector";
import { FeedbackBanner } from "./FeedbackBanner";
import { ToolInventory } from "./ToolInventory";

export function WorkshopScreen() {
  const [showObjectives, setShowObjectives] = useState(false);

  const actionCount = useWorkshopStore((s) => s.session.history.length);
  const isAnimating = useWorkshopStore((s) => s.isAnimating);
  const returnToMenu = useWorkshopStore((s) => s.returnToMenu);
  const finishActivity = useWorkshopStore((s) => s.finishActivity);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950 select-none">
      {/* Camada 3D ao fundo */}
      <WorkshopCanvas />

      {/* Camada de HUD sobreposta */}
      <div className="pointer-events-none absolute inset-0 grid grid-rows-[auto_minmax(0,1fr)_auto] p-4 md:p-6">
        {/* Cabeçalho Superior */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          {/* Atividade */}
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-4 py-1 backdrop-blur-md">
            <button
              type="button"
              onClick={returnToMenu}
              className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
              Sair
            </button>
            <div className="h-4 w-px bg-slate-700" />
            {/* Título da Atividade */}
            <div>
              <h1 className="text-3xl font-semibold text-white">
                {ACTIVITY_01.title}
              </h1>
              <p className="text-xs text-slate-400">
                Ações registradas: {actionCount}
              </p>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowObjectives((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-500/60 hover:text-white"
            >
              <ListChecks className="h-4 w-4 text-sky-400" />
              Objetivos
            </button>

            <button
              type="button"
              disabled={isAnimating}
              onClick={finishActivity}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-50"
            >
              <ClipboardCheck className="h-4 w-4" />
              Validar e Concluir
            </button>
          </div>
        </header>

        {/* Área Central: Popover de Objetivos + Inspetor Lateral */}
        <div className="relative flex min-h-0 items-center justify-between gap-4 py-2">
          <div>
            {showObjectives && (
              <div className="pointer-events-auto w-80 rounded-2xl border border-slate-700/80 bg-slate-900/95 p-4 text-slate-100 shadow-2xl backdrop-blur-md">
                <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-sky-400">
                  <CheckSquare className="h-4 w-4" />
                  Roteiro de Referência
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {ACTIVITY_01.objectives.map((obj, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-sky-400">
                        {index + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <ComponentInspector />
        </div>

        {/* Rodapé: Barra de Feedback + Inventário de Ferramentas */}
        <footer className="grid grid-cols-1 justify-items-center gap-3 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
          <div className="flex w-full min-w-0 justify-center xl:justify-start">
            <FeedbackBanner />
          </div>
          <ToolInventory />
        </footer>
      </div>
    </div>
  );
}
