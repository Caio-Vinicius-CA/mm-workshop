import { create } from "zustand";
import type { ComponentId, ToolId } from "../core/domain/entities";
import type { ProcedureId } from "../core/domain/procedures";
import type {
  EvaluationReport,
  SimulationSession,
} from "../core/domain/simulation";
import { evaluateSession } from "../core/engine/evaluateSession";
import { executeProcedure } from "../core/engine/executeProcedure";
import { createInitialSession } from "../data/activities";
import { PROCEDURES } from "../data/procedures";
import { TOOLS } from "../data/tools";

export type AppScreen = "menu" | "workshop" | "evaluation";

export interface FeedbackMessage {
  id: number;
  type: "success" | "error" | "info";
  message: string;
}

interface WorkshopState {
  screen: AppScreen;
  session: SimulationSession;
  selectedComponentId: ComponentId | null;
  isAnimating: boolean;
  lastAnimatedProcedure: ProcedureId | null;
  feedback: FeedbackMessage | null;
  evaluationReport: EvaluationReport | null;

  // Navegação e ciclo de vida da sessão
  startActivity: () => void;
  returnToMenu: () => void;
  finishActivity: () => void;

  // Interações na oficina
  selectComponent: (componentId: ComponentId | null) => void;
  selectTool: (toolId: ToolId) => void;
  runProcedure: (procedureId: ProcedureId) => boolean;

  // Sincronização com a camada 3D
  finishAnimation: () => void;
  clearFeedback: () => void;
}

export const useWorkshopStore = create<WorkshopState>((set, get) => ({
  screen: "menu",
  session: createInitialSession(),
  selectedComponentId: null,
  isAnimating: false,
  lastAnimatedProcedure: null,
  feedback: null,
  evaluationReport: null,

  startActivity: () => {
    set({
      screen: "workshop",
      session: createInitialSession(),
      selectedComponentId: null,
      isAnimating: false,
      lastAnimatedProcedure: null,
      evaluationReport: null,
      feedback: {
        id: Date.now(),
        type: "info",
        message:
          "Atividade iniciada. Selecione um componente na bancada ou no painel para inspecionar.",
      },
    });
  },

  returnToMenu: () => {
    set({
      screen: "menu",
      session: createInitialSession(),
      selectedComponentId: null,
      isAnimating: false,
      lastAnimatedProcedure: null,
      feedback: null,
      evaluationReport: null,
    });
  },

  selectComponent: (componentId) => {
    if (get().isAnimating) return;
    set({ selectedComponentId: componentId });
  },

  selectTool: (toolId) => {
    if (get().isAnimating) return;
    const tool = TOOLS[toolId];
    set((state) => ({
      session: {
        ...state.session,
        selectedToolId: toolId,
      },
      feedback: {
        id: Date.now(),
        type: "info",
        message: `Ferramenta equipada: ${tool.name}.`,
      },
    }));
  },

  runProcedure: (procedureId) => {
    const { isAnimating, session } = get();

    // Impede execução concorrente enquanto uma peça ainda está se movendo no 3D
    if (isAnimating) return false;

    const procedure = PROCEDURES[procedureId];
    if (!procedure) return false;

    const result = executeProcedure(session, procedure, session.selectedToolId);

    if (!result.success) {
      // Atualiza apenas o histórico (tentativa inválida) e exibe o motivo técnico
      set({
        session: result.nextSession,
        feedback: {
          id: Date.now(),
          type: "error",
          message: result.message,
        },
      });
      return false;
    }

    // Operação válida: aplica novo estado, exibe feedback e ativa trava de animação
    set({
      session: result.nextSession,
      isAnimating: true,
      lastAnimatedProcedure: procedureId,
      feedback: {
        id: Date.now(),
        type: "success",
        message: result.message,
      },
    });

    return true;
  },

  finishAnimation: () => {
    set({
      isAnimating: false,
      lastAnimatedProcedure: null,
    });
  },

  finishActivity: () => {
    const { isAnimating, session } = get();
    if (isAnimating) return;

    const report = evaluateSession(session);

    set({
      session: {
        ...session,
        completed: true,
      },
      evaluationReport: report,
      screen: "evaluation",
    });
  },

  clearFeedback: () => {
    set({ feedback: null });
  },
}));
