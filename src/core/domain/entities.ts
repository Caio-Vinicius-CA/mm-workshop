export type ToolId =
  | "none"
  | "phillips-screwdriver"
  | "antistatic-brush"
  | "air-blower";

export interface Tool {
  id: ToolId;
  name: string;
  description: string;
  iconName: string;
}

export type ComponentId =
  | "power-cable"
  | "pc-case"
  | "psu"
  | "motherboard"
  | "f-panel"
  | "ram"
  | "cpu-cooler"
  | "ssd";

/** Definição estática e imutável do componente (catálogo) */
export interface ComponentDefinition {
  id: ComponentId;
  name: string;
  category: "external" | "structural" | "internal" | "cable";
  functionDescription: string;
  maintenanceTip: string;
  /** ID do nó correspondente na cena 3D (ponte com src/three) */
  meshNodeId: string;
}

/** Estado mutável de uma peça específica durante a simulação */
export interface ComponentState {
  installed: boolean;
  connected: boolean;
  secured: boolean;
  cleaned: boolean;
}

/** Instância ativa no computador virtual */
export interface ComponentInstance {
  definitionId: ComponentId;
  state: ComponentState;
  /** IDs de componentes que bloqueiam o acesso físico a esta peça */
  blockedBy: ComponentId[];
}

export interface ComputerState {
  poweredOn: boolean;
  components: Record<ComponentId, ComponentInstance>;
}
