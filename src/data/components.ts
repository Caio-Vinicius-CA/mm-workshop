import type {
  ComponentDefinition,
  ComponentId,
  ComputerState,
} from "../core/domain/entities";

export const COMPONENT_DEFINITIONS: Record<ComponentId, ComponentDefinition> = {
  "power-cable": {
    id: "power-cable",
    name: "Cabo de Alimentação",
    category: "external",
    functionDescription:
      "Conecta a fonte de alimentação do computador à rede elétrica.",
    maintenanceTip:
      "Desconecte sempre antes de abrir o gabinete para eliminar risco elétrico.",
    meshNodeId: "mesh_power_cable",
  },
  "pc-case": {
    id: "pc-case",
    name: "Tampa Lateral do Gabinete",
    category: "structural",
    functionDescription:
      "Fecha e protege o interior do gabinete contra poeira e impactos.",
    maintenanceTip:
      "Solte os parafusos traseiros com Chave Phillips antes de remover a tampa.",
    meshNodeId: "mesh_pc_case_panel",
  },
  psu: {
    id: "psu",
    name: "Fonte de Alimentação (PSU)",
    category: "internal",
    functionDescription:
      "Converte a energia da tomada para as tensões contínuas usadas pelas peças.",
    maintenanceTip:
      "Desparafuse do chassi e use o soprador de ar na grade de ventilação.",
    meshNodeId: "mesh_psu",
  },
  motherboard: {
    id: "motherboard",
    name: "Placa-Mãe (Motherboard)",
    category: "internal",
    functionDescription:
      "Interliga processador, memória, armazenamento e conectores frontais.",
    maintenanceTip:
      "Desconecte o F-Panel e remova RAM, cooler e SSD antes de desparafusar a placa.",
    meshNodeId: "mesh_motherboard",
  },
  "f-panel": {
    id: "f-panel",
    name: "Conectores F-Panel",
    category: "cable",
    functionDescription:
      "Liga os botões Power/Reset e LEDs frontais do gabinete à placa-mãe.",
    maintenanceTip:
      "Puxe os conectores delicadamente com a mão livre antes de retirar a placa-mãe.",
    meshNodeId: "mesh_f_panel",
  },
  ram: {
    id: "ram",
    name: "Memória RAM",
    category: "internal",
    functionDescription:
      "Armazena dados temporários de acesso rápido para o sistema e programas.",
    maintenanceTip:
      "Abra as travas laterais manualmente e limpe com pincel antiestático.",
    meshNodeId: "mesh_ram",
  },
  "cpu-cooler": {
    id: "cpu-cooler",
    name: "Cooler do Processador",
    category: "internal",
    functionDescription:
      "Dissipa o calor gerado pelo processador por meio de aletas e ventoinha.",
    maintenanceTip:
      "Remova os parafusos de fixação e sopre a poeira acumulada nas aletas.",
    meshNodeId: "mesh_cpu_cooler",
  },
  ssd: {
    id: "ssd",
    name: "Unidade SSD",
    category: "internal",
    functionDescription:
      "Armazena permanentemente o sistema operacional, aplicativos e arquivos.",
    maintenanceTip:
      "Desparafuse o suporte e higienize a carcaça/contatos com pincel antiestático.",
    meshNodeId: "mesh_ssd",
  },
};

export function createInitialComputerState(): ComputerState {
  return {
    poweredOn: false,
    components: {
      "power-cable": {
        definitionId: "power-cable",
        blockedBy: [],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: true,
        },
      },
      "pc-case": {
        definitionId: "pc-case",
        blockedBy: [],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: true,
        },
      },
      psu: {
        definitionId: "psu",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: false,
        },
      },
      motherboard: {
        definitionId: "motherboard",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: false,
        },
      },
      "f-panel": {
        definitionId: "f-panel",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: true,
        },
      },
      ram: {
        definitionId: "ram",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: false,
        },
      },
      "cpu-cooler": {
        definitionId: "cpu-cooler",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: false,
        },
      },
      ssd: {
        definitionId: "ssd",
        blockedBy: ["pc-case"],
        state: {
          installed: true,
          connected: true,
          secured: true,
          cleaned: false,
        },
      },
    },
  };
}
