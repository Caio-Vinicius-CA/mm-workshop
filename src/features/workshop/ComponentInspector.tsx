import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Info,
  Lock,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { ComponentId } from '../../core/domain/entities';
import { isComponentAccessible } from '../../core/engine/selectors';
import { COMPONENT_DEFINITIONS } from '../../data/components';
import { getProceduresForComponent } from '../../data/procedures';
import { TOOLS } from '../../data/tools';
import { useWorkshopStore } from '../../store/useWorkshopStore';

const COMPONENT_ORDER: ComponentId[] = [
  'power-cable',
  'pc-case',
  'psu',
  'motherboard',
  'f-panel',
  'ram',
  'cpu-cooler',
  'ssd',
];

const CLEANABLE_COMPONENTS: ComponentId[] = [
  'psu',
  'motherboard',
  'ram',
  'cpu-cooler',
  'ssd',
];

export function ComponentInspector() {
  const [isComponentListCollapsed, setIsComponentListCollapsed] = useState(false);
  const computer = useWorkshopStore((s) => s.session.computer);
  const selectedComponentId = useWorkshopStore((s) => s.selectedComponentId);
  const isAnimating = useWorkshopStore((s) => s.isAnimating);
  const selectComponent = useWorkshopStore((s) => s.selectComponent);
  const runProcedure = useWorkshopStore((s) => s.runProcedure);

  if (!selectedComponentId) {
    if (isComponentListCollapsed) {
      return (
        <aside className="pointer-events-auto flex w-12 flex-col items-center rounded-2xl border border-slate-700/80 bg-slate-900/90 p-2 text-slate-100 shadow-2xl backdrop-blur-md">
          <button
            type="button"
            aria-label="Expandir lista de componentes"
            title="Expandir lista de componentes"
            aria-expanded={false}
            onClick={() => setIsComponentListCollapsed(false)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-sky-400 transition hover:bg-slate-800 hover:text-white"
          >
            <Cpu className="h-5 w-5" />
          </button>
        </aside>
      );
    }

    return (
      <aside className="pointer-events-auto flex max-h-full min-h-0 w-80 max-w-full flex-col gap-3 rounded-2xl border border-slate-700/80 bg-slate-900/90 p-4 text-slate-100 shadow-2xl backdrop-blur-md">
        <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Cpu className="h-5 w-5 shrink-0 text-sky-400" />
            <div>
              <h2 className="text-sm font-semibold">Componentes na Bancada</h2>
              <p className="text-xs text-slate-400">Clique no modelo 3D ou selecione abaixo</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Minimizar lista de componentes"
            title="Minimizar lista de componentes"
            aria-expanded={true}
            onClick={() => setIsComponentListCollapsed(true)}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-1.5 overflow-y-auto pr-1">
          {COMPONENT_ORDER.map((id) => {
            const def = COMPONENT_DEFINITIONS[id];
            const instance = computer.components[id];
            const accessible = isComponentAccessible(computer, id);
            const needsCleaning = CLEANABLE_COMPONENTS.includes(id);

            return (
              <button
                key={id}
                type="button"
                onClick={() => selectComponent(id)}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-800/50 px-3 py-2.5 text-left transition hover:border-sky-500/50 hover:bg-slate-800"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-slate-200">{def.name}</span>
                  <span className="text-xs text-slate-400">
                    {instance.state.installed ? 'Instalado' : 'Na bancada'}
                    {needsCleaning && (instance.state.cleaned ? ' • Limpo' : ' • Com poeira')}
                  </span>
                </div>

                {!accessible ? (
                  <span title="Acesso bloqueado por outro componente">
                    <Lock className="h-4 w-4 text-amber-400" />
                  </span>
                ) : needsCleaning && instance.state.cleaned ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                ) : null}
              </button>
            );
          })}
        </div>
      </aside>
    );
  }

  const definition = COMPONENT_DEFINITIONS[selectedComponentId];
  const instance = computer.components[selectedComponentId];
  const procedures = getProceduresForComponent(selectedComponentId);
  const needsCleaning = CLEANABLE_COMPONENTS.includes(selectedComponentId);

  return (
    <aside className="pointer-events-auto flex max-h-full min-h-0 w-80 max-w-full flex-col gap-4 overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900/90 p-4 text-slate-100 shadow-2xl backdrop-blur-md">
      <div className="flex items-start justify-between gap-2 border-b border-slate-800 pb-3">
        <div>
          <button
            type="button"
            onClick={() => selectComponent(null)}
            className="mb-1 inline-flex items-center gap-1 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            Todos os componentes
          </button>
          <h2 className="text-base font-semibold leading-tight text-white">
            {definition.name}
          </h2>
        </div>
      </div>

      {/* Badges de Estado */}
      <div className="flex flex-wrap gap-1.5">
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            instance.state.installed
              ? 'bg-slate-800 text-slate-200'
              : 'bg-sky-500/20 text-sky-300'
          }`}
        >
          {instance.state.installed ? 'Instalado no gabinete' : 'Removido na bancada'}
        </span>

        {needsCleaning && (
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              instance.state.cleaned
                ? 'bg-emerald-500/20 text-emerald-300'
                : 'bg-amber-500/20 text-amber-300'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            {instance.state.cleaned ? 'Limpo' : 'Requer limpeza'}
          </span>
        )}
      </div>

      {/* Descrição Didática */}
      <div className="space-y-2 rounded-xl bg-slate-950/60 p-3 text-xs text-slate-300">
        <p>{definition.functionDescription}</p>
        <div className="flex items-start gap-1.5 border-t border-slate-800/80 pt-2 text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
          <span>{definition.maintenanceTip}</span>
        </div>
      </div>

      {/* Ações / Procedimentos disponíveis */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Procedimentos
        </span>

        {procedures.map((proc) => {
          const requiredTool = TOOLS[proc.requiredToolId];
          return (
            <button
              key={proc.id}
              type="button"
              disabled={isAnimating}
              onClick={() => runProcedure(proc.id)}
              className="flex flex-col gap-1 rounded-xl border border-slate-700 bg-slate-800/90 px-3 py-2.5 text-left transition hover:border-sky-400 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span className="text-sm font-medium text-white">{proc.name}</span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <Wrench className="h-3 w-3 text-sky-400" />
                Ferramenta: {requiredTool.name}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}