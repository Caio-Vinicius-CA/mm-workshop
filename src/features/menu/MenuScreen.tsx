import { Clock, Cpu, Play, ShieldCheck, Wrench } from "lucide-react";
import { ACTIVITY_01 } from "../../data/activities";
import { useWorkshopStore } from "../../store/useWorkshopStore";

export function MenuScreen() {
  const startActivity = useWorkshopStore((s) => s.startActivity);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-slate-950 p-4 text-slate-100 sm:p-6">
      <div className="w-full max-w-3xl space-y-6 sm:space-y-8">
        {/* Cabeçalho da Plataforma */}
        <header className="space-y-3 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-400 uppercase">
            <Wrench className="h-3.5 w-3.5" />
            Simulador Interativo de Hardware
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
            M&amp;M Workshop
          </h1>
          <p className="mx-auto max-w-xl text-base text-slate-400 place-self-center">
            Pratique procedimentos de manutenção, identificação de peças e
            regras de segurança em uma bancada 3D interativa.
          </p>
        </header>

        {/* Cartão da Atividade 01 */}
        <section className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
                <Cpu className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white">
                  {ACTIVITY_01.title}
                </h2>
                <div className="mt-1 flex items-center gap-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {ACTIVITY_01.difficulty}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {ACTIVITY_01.estimatedTime}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={startActivity}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:bg-sky-400"
            >
              <Play className="h-4 w-4 fill-current" />
              Iniciar Oficina
            </button>
          </div>

          <div className="mt-5 space-y-4">
            <p className="text-sm leading-relaxed text-slate-300">
              {ACTIVITY_01.summary}
            </p>

            <div className="rounded-2xl bg-slate-950/60 p-4">
              <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Objetivos da Prática
              </h3>
              <ul className="space-y-2 text-sm text-slate-300">
                {ACTIVITY_01.objectives.map((objective, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-800 text-xs font-semibold text-sky-400">
                      {idx + 1}
                    </span>
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
