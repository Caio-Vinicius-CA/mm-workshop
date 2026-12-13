import type { ComponentId } from '../domain/entities';
import type { EvaluationCriterion, EvaluationReport, SimulationSession } from '../domain/simulation';

const REQUIRED_CLEANED_COMPONENTS: ComponentId[] = [
  'psu',
  'motherboard',
  'ram',
  'cpu-cooler',
  'ssd',
];

const ALL_COMPONENTS: ComponentId[] = [
  'power-cable',
  'pc-case',
  'psu',
  'motherboard',
  'f-panel',
  'ram',
  'cpu-cooler',
  'ssd',
];

export function evaluateSession(session: SimulationSession): EvaluationReport {
  const { components } = session.computer;

  const allInstalledAndConnected = ALL_COMPONENTS.every((id) => {
    const st = components[id].state;
    return st.installed && st.connected && st.secured;
  });

  const allRequiredCleaned = REQUIRED_CLEANED_COMPONENTS.every(
    (id) => components[id].state.cleaned
  );

  const caseClosed =
    components['pc-case'].state.installed && components['pc-case'].state.secured;

  const powerReconnected =
    components['power-cable'].state.installed && components['power-cable'].state.connected;

  const criteria: EvaluationCriterion[] = [
    {
      id: 'cleanliness',
      label: 'Limpeza preventiva concluída',
      passed: allRequiredCleaned,
      details: allRequiredCleaned
        ? 'Fonte (PSU), placa-mãe, memória RAM, cooler e SSD foram higienizados.'
        : 'Ainda há componentes internos aguardando limpeza preventiva.',
    },
    {
      id: 'reassembly',
      label: 'Remontagem e conexões internas',
      passed: allInstalledAndConnected,
      details: allInstalledAndConnected
        ? 'Todos os componentes internos e os cabos do F-Panel foram instalados e fixados.'
        : 'Verifique se todas as peças internas e os conectores do F-Panel estão devidamente encaixados.',
    },
    {
      id: 'closure',
      label: 'Fechamento e alimentação final',
      passed: caseClosed && powerReconnected,
      details:
        caseClosed && powerReconnected
          ? 'Tampa lateral do gabinete fechada e cabo de energia reconectado com segurança.'
          : 'Feche a tampa lateral do gabinete e reconecte o cabo de energia.',
    },
  ];

  const invalidAttempts = session.history.filter((item) => !item.valid).length;
  const approved = criteria.every((c) => c.passed);

  return {
    approved,
    totalActions: session.history.length,
    invalidAttempts,
    criteria,
    actionLog: session.history,
  };
}