import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  Home,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { COMPONENT_DEFINITIONS } from "../../data/components";
import { TOOLS } from "../../data/tools";
import { useWorkshopStore } from "../../store/useWorkshopStore";

export function EvaluationScreen() {
  const report = useWorkshopStore((s) => s.evaluationReport);
  const startActivity = useWorkshopStore((s) => s.startActivity);
  const returnToMenu = useWorkshopStore((s) => s.returnToMenu);

  if (!report) return null;

  return (
    <div className="min-h-dvh bg-slate-950 p-4 text-slate-100 sm:p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Banner de Resultado Geral */}
        <section
          className={`rounded-3xl border p-4 sm:p-8 ${
            report.approved
              ? "border-emerald-500/40 bg-emerald-950/30"
              : "border-amber-500/40 bg-amber-950/30"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-start gap-4">
              {report.approved ? (
                <CheckCircle2 className="h-10 w-10 shrink-0 text-emerald-400" />
              ) : (
                <AlertCircle className="h-10 w-10 shrink-0 text-amber-400" />
              )}
              <div>
                <span className="text-xs font-semibold tracking-wider uppercase opacity-80 place-self-center">
                  Relatório de Avaliação — Atividade 01
                </span>
                <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                  {report.approved
                    ? "Manutenção Aprovada!"
                    : "Montagem Incompleta ou Pendente"}
                </h1>
                <p className="mt-1 text-sm text-slate-300">
                  {report.approved
                    ? "Todos os requisitos de limpeza, remontagem e segurança foram atendidos."
                    : "Alguns critérios obrigatórios não foram concluídos antes da validação."}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={returnToMenu}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
              >
                <Home className="h-4 w-4" />
                Menu Principal
              </button>
              <button
                type="button"
                onClick={startActivity}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
              >
                <RotateCcw className="h-4 w-4" />
                Refazer Atividade
              </button>
            </div>
          </div>

          {/* Métricas de Qualidade do Procedimento */}
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-900/70 p-4">
              <span className="text-xs text-slate-400">
                Total de Tentativas
              </span>
              <p className="mt-1 text-2xl font-bold text-white">
                {report.totalActions}
              </p>
            </div>
            <div className="rounded-2xl bg-slate-900/70 p-4">
              <span className="text-xs text-slate-400">Operações Válidas</span>
              <p className="mt-1 text-2xl font-bold text-emerald-400">
                {report.totalActions - report.invalidAttempts}
              </p>
            </div>
            <div className="col-span-2 rounded-2xl bg-slate-900/70 p-4 sm:col-span-1">
              <span className="text-xs text-slate-400">
                Tentativas Inválidas
              </span>
              <p
                className={`mt-1 text-2xl font-bold ${
                  report.invalidAttempts === 0
                    ? "text-emerald-400"
                    : "text-rose-400"
                }`}
              >
                {report.invalidAttempts}
              </p>
            </div>
          </div>
        </section>

        {/* Critérios Técnicos Verificados */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 sm:p-6">
          <h2 className="mb-4 text-base font-semibold text-white">
            Critérios de Validação do Equipamento
          </h2>
          <div className="space-y-3">
            {report.criteria.map((criterion) => (
              <div
                key={criterion.id}
                className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-950/60 p-4"
              >
                {criterion.passed ? (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                ) : (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                )}
                <div>
                  <h3 className="text-sm font-semibold text-slate-100 place-self-start">
                    {criterion.label}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {criterion.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Histórico Cronológico da Sessão */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-sky-400" />
            <h2 className="text-base font-semibold text-white">
              Histórico de Ações da Sessão
            </h2>
          </div>

          {report.actionLog.length === 0 ? (
            <p className="text-sm text-slate-400">
              Nenhuma ação foi executada nesta sessão.
            </p>
          ) : (
            <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
              {report.actionLog.map((entry, idx) => {
                const componentName =
                  COMPONENT_DEFINITIONS[entry.targetComponentId]?.name ??
                  entry.targetComponentId;
                const toolName = TOOLS[entry.toolUsed]?.name ?? entry.toolUsed;

                return (
                  <div
                    key={entry.id}
                    className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs ${
                      entry.valid
                        ? "border-slate-800 bg-slate-950/50 text-slate-300"
                        : "border-rose-500/30 bg-rose-950/20 text-rose-200"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="font-mono text-slate-500">
                        #{idx + 1}
                      </span>
                      <div>
                        <p className="font-medium">{entry.message}</p>
                        <p className="mt-0.5 text-[11px] opacity-75">
                          Alvo: {componentName} • Ferramenta: {toolName}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-md px-2 py-0.5 font-semibold ${
                        entry.valid
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-rose-500/20 text-rose-300"
                      }`}
                    >
                      {entry.valid ? "Válida" : "Inválida"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
