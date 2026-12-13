import type { ComponentId, ComputerState, ToolId } from './entities';
import type { ProcedureId } from './procedures';

export interface ActionRecord {
  id: string;
  timestamp: number;
  procedureId: ProcedureId;
  targetComponentId: ComponentId;
  toolUsed: ToolId;
  valid: boolean;
  message: string;
}

export interface SimulationSession {
  activityId: string;
  computer: ComputerState;
  selectedToolId: ToolId;
  history: ActionRecord[];
  completed: boolean;
}

export interface ExecutionResult {
  success: boolean;
  message: string;
  nextSession: SimulationSession;
}

export interface EvaluationCriterion {
  id: string;
  label: string;
  passed: boolean;
  details: string;
}

export interface EvaluationReport {
  approved: boolean;
  totalActions: number;
  invalidAttempts: number;
  criteria: EvaluationCriterion[];
  actionLog: ActionRecord[];
}