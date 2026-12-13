import type {
  ComponentId,
  ComponentState,
  ComputerState,
  ToolId,
} from "./entities";

export type ProcedureId =
  | "disconnect-power-cable"
  | "connect-power-cable"
  | "open-pc-case"
  | "close-pc-case"
  | "disconnect-f-panel"
  | "connect-f-panel"
  | "remove-ram"
  | "install-ram"
  | "clean-ram"
  | "remove-cooler"
  | "install-cooler"
  | "clean-cooler"
  | "remove-ssd"
  | "install-ssd"
  | "clean-ssd"
  | "remove-psu"
  | "install-psu"
  | "clean-psu"
  | "remove-motherboard"
  | "install-motherboard"
  | "clean-motherboard";

export interface PreconditionRule {
  id: string;
  /** Retorna true se a condição foi satisfeita */
  check: (computer: ComputerState) => boolean;
  /** Mensagem pedagógica exibida caso o usuário viole esta regra */
  failureMessage: string;
}

export interface Procedure {
  id: ProcedureId;
  name: string;
  targetComponentId: ComponentId;
  requiredToolId: ToolId;
  wrongToolMessage: string;
  successMessage: string;
  preconditions: PreconditionRule[];
  /** Alterações aplicadas no estado do componente alvo se todas as regras passarem */
  stateEffects: Partial<ComponentState>;
}
