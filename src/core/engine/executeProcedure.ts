import type { ToolId } from '../domain/entities';
import type { Procedure } from '../domain/procedures';
import type { ActionRecord, ExecutionResult, SimulationSession } from '../domain/simulation';

export function executeProcedure(
  session: SimulationSession,
  procedure: Procedure,
  selectedToolId: ToolId
): ExecutionResult {
  const createRecord = (valid: boolean, message: string): ActionRecord => ({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: Date.now(),
    procedureId: procedure.id,
    targetComponentId: procedure.targetComponentId,
    toolUsed: selectedToolId,
    valid,
    message,
  });

  // 1. Validação de Ferramenta (RN04)
  if (procedure.requiredToolId !== selectedToolId) {
    const record = createRecord(false, procedure.wrongToolMessage);
    return {
      success: false,
      message: procedure.wrongToolMessage,
      nextSession: {
        ...session, // Estado do computador permanece intacto (RN08)
        history: [...session.history, record],
      },
    };
  }

  // 2. Validação de Pré-condições e Dependências (RN01, RN02, RN03, RN05, RN06)
  for (const rule of procedure.preconditions) {
    if (!rule.check(session.computer)) {
      const record = createRecord(false, rule.failureMessage);
      return {
        success: false,
        message: rule.failureMessage,
        nextSession: {
          ...session, // Estado do computador permanece intacto (RN08)
          history: [...session.history, record],
        },
      };
    }
  }

  // 3. Aplicação Imutável dos Efeitos no Componente Alvo
  const targetInstance = session.computer.components[procedure.targetComponentId];
  const updatedComputer = {
    ...session.computer,
    components: {
      ...session.computer.components,
      [procedure.targetComponentId]: {
        ...targetInstance,
        state: {
          ...targetInstance.state,
          ...procedure.stateEffects,
        },
      },
    },
  };

  const successRecord = createRecord(true, procedure.successMessage);

  return {
    success: true,
    message: procedure.successMessage,
    nextSession: {
      ...session,
      computer: updatedComputer,
      history: [...session.history, successRecord],
    },
  };
}