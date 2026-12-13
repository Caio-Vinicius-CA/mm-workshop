import type { SimulationSession } from "../core/domain/simulation";
import { createInitialComputerState } from "./components";

export interface ActivityDefinition {
  id: string;
  title: string;
  difficulty: "Iniciante" | "Intermediário";
  estimatedTime: string;
  summary: string;
  objectives: string[];
}

export const ACTIVITY_01: ActivityDefinition = {
  id: "activity-01-preventive-cleaning",
  title: "Atividade 01 — Limpeza Preventiva",
  difficulty: "Iniciante",
  estimatedTime: "5 a 10 min",
  summary:
    "Prepare o computador com segurança, abra o gabinete, remova e higienize os componentes internos e realize a remontagem completa.",
  objectives: [
    "Desconectar a alimentação elétrica antes de abrir o gabinete.",
    "Abrir a tampa lateral com a ferramenta adequada.",
    "Desconectar o cabo PCIe e remover GPU, memória RAM e cooler do processador.",
    "Limpar cada componente removido com a ferramenta apropriada.",
    "Reinstalar todas as peças, reconectar cabos, fechar o gabinete e religar a energia.",
  ],
};

export function createInitialSession(): SimulationSession {
  return {
    activityId: ACTIVITY_01.id,
    computer: createInitialComputerState(),
    selectedToolId: "none",
    history: [],
    completed: false,
  };
}
