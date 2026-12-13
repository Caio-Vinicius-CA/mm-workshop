import type { Tool, ToolId } from "../core/domain/entities";

export const TOOLS: Record<ToolId, Tool> = {
  none: {
    id: "none",
    name: "Mão Livre",
    description:
      "Para travas manuais, encaixes de pressão e desconexão de cabos.",
    iconName: "Hand",
  },
  "phillips-screwdriver": {
    id: "phillips-screwdriver",
    name: "Chave Phillips",
    description:
      "Utilizada para remover e fixar parafusos do gabinete, GPU e cooler.",
    iconName: "Wrench",
  },
  "antistatic-brush": {
    id: "antistatic-brush",
    name: "Pincel Antiestático",
    description:
      "Ideal para limpeza delicada de contatos e circuitos sem gerar estática.",
    iconName: "Brush",
  },
  "air-blower": {
    id: "air-blower",
    name: "Soprador de Ar",
    description:
      "Remove poeira acumulada em dissipadores, aletas e ventoinhas.",
    iconName: "Wind",
  },
};

export const TOOL_LIST: Tool[] = Object.values(TOOLS);
