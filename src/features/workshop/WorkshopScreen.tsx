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
  const [checkedObjectives, setCheckedObjectives] = useState<boolean[]>(
    () => ACTIVITY_01.objectives.map(() => false),
  );

  const actionCount = useWorkshopStore((s) => s.session.history.length);
  const isAnimating = useWorkshopStore((s) => s.isAnimating);
  const returnToMenu = useWorkshopStore((s) => s.returnToMenu);
  const finishActivity = useWorkshopStore((s) => s.finishActivity);
  const completedObjectives = checkedObjectives.filter(Boolean).length;

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-slate-950 select-none">
      {/* Camada 3D ao fundo */}
      <WorkshopCanvas />

      {/* Camada de HUD sobreposta */}
      <div className="pointer-events-none absolute inset-0 grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto] p-3 sm:p-4 md:p-6">
        {/* Cabeçalho Superior */}
        <header className="flex flex-wrap items-center justify-between gap-3 max-sm:flex-col max-sm:items-stretch max-sm:gap-2">
          {/* Atividade */}
          <div className="pointer-events-auto flex items-center gap-2.5 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-4 py-1 backdrop-blur-md max-sm:w-full max-sm:rounded-xl max-sm:px-3 max-sm:py-2">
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
            <div className="min-w-0 flex-1 max-sm:text-left">
              <h1 className="workshop-activity-title text-3xl font-semibold text-white">
                {ACTIVITY_01.title}
              </h1>
              <p className="text-xs text-slate-400">
                Ações registradas: {actionCount}
              </p>
            </div>
          </div>

          <div className="pointer-events-auto flex items-center gap-2.5 max-sm:grid max-sm:w-full max-sm:grid-cols-2 max-sm:gap-2">
            <button
              type="button"
              onClick={() => setShowObjectives((prev) => !prev)}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2.5 text-sm font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-500/60 hover:text-white max-sm:min-w-0 max-sm:px-2 max-sm:py-2 max-sm:text-xs"
            >
              <ListChecks className="h-4 w-4 text-sky-400" />
              Objetivos
            </button>

            <button
              type="button"
              disabled={isAnimating}
              onClick={finishActivity}
              className="inline-flex min-w-0 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400 disabled:opacity-50 max-sm:px-2 max-sm:py-2 max-sm:text-xs"
            >
              <ClipboardCheck className="h-4 w-4" />
              Validar e Concluir
            </button>
          </div>
        </header>

        {/* Área Central: Popover de Objetivos + Inspetor Lateral */}
        <div className="relative flex min-h-0 items-center justify-between gap-4 py-2 max-sm:gap-0">
          <div
            className={`min-h-0 ${
              showObjectives ? "max-sm:h-full max-sm:w-full" : ""
            }`}
          >
            {showObjectives && (
              <div className="pointer-events-auto max-h-full w-80 max-w-full overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900/95 p-4 text-slate-100 shadow-2xl backdrop-blur-md">
                <div className="mb-2.5 flex items-center justify-between gap-2 text-sm font-semibold text-sky-400">
                  <span className="inline-flex items-center gap-2">
                    <CheckSquare className="h-4 w-4" />
                    Roteiro de Referência
                  </span>
                  <span className="shrink-0 text-xs text-slate-400">
                    {completedObjectives}/{ACTIVITY_01.objectives.length}
                  </span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {ACTIVITY_01.objectives.map((obj, index) => (
                    <li key={index}>
                      <label className="flex cursor-pointer items-start gap-2 rounded-lg p-1 transition hover:bg-slate-800/60">
                        <input
                          type="checkbox"
                          checked={checkedObjectives[index]}
                          onChange={(event) => {
                            const isChecked = event.currentTarget.checked;
                            setCheckedObjectives((current) =>
                              current.map((checked, objectiveIndex) =>
                                objectiveIndex === index
                                  ? isChecked
                                  : checked,
                              ),
                            );
                          }}
                          className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500"
                        />
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 text-[10px] font-bold text-sky-400 ${
                            checkedObjectives[index] ? "opacity-60" : ""
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span
                          className={
                            checkedObjectives[index]
                              ? "text-slate-500 line-through"
                              : ""
                          }
                        >
                          {obj}
                        </span>
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div
            className={`h-full max-h-full min-h-0 max-sm:w-full ${
              showObjectives ? "max-sm:hidden" : ""
            }`}
          >
            <ComponentInspector />
          </div>
        </div>

        {/* Rodapé: Barra de Feedback + Inventário de Ferramentas */}
        <footer className="grid grid-cols-1 justify-items-center gap-3 max-sm:gap-2 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
          <div className="flex w-full min-w-0 justify-center xl:justify-start">
            <FeedbackBanner />
          </div>
          <ToolInventory />
        </footer>
      </div>
    </div>
  );
}
