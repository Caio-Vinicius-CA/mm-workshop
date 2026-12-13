import type { ComponentId } from '../core/domain/entities';
import type { PreconditionRule, Procedure, ProcedureId } from '../core/domain/procedures';
import { isComponentAccessible } from '../core/engine/selectors';

const rulePowerDisconnected: PreconditionRule = {
  id: 'power-disconnected',
  check: (c) => !c.components['power-cable'].state.connected,
  failureMessage:
    'Risco elétrico! Desconecte o cabo de alimentação traseiro antes de manipular o interior.',
};

const ruleCaseOpen: PreconditionRule = {
  id: 'case-open',
  check: (c) => !c.components['pc-case'].state.installed,
  failureMessage:
    'Acesso bloqueado. Abra a tampa lateral do gabinete antes de manipular componentes internos.',
};

const ruleMotherboardInstalled: PreconditionRule = {
  id: 'motherboard-installed',
  check: (c) => c.components.motherboard.state.installed,
  failureMessage:
    'A placa-mãe precisa estar instalada no gabinete antes de encaixar este componente.',
};

export const PROCEDURES: Record<ProcedureId, Procedure> = {
  // ================= ALIMENTAÇÃO E GABINETE =================
  'disconnect-power-cable': {
    id: 'disconnect-power-cable',
    name: 'Desconectar cabo de energia',
    targetComponentId: 'power-cable',
    requiredToolId: 'none',
    wrongToolMessage: 'Use a mão livre para desconectar o cabo de alimentação.',
    successMessage: 'Cabo de alimentação desconectado. Bancada segura para abertura.',
    preconditions: [
      {
        id: 'power-is-connected',
        check: (c) => c.components['power-cable'].state.connected,
        failureMessage: 'O cabo de alimentação já está desconectado.',
      },
    ],
    stateEffects: { installed: false, connected: false, secured: false },
  },

  'connect-power-cable': {
    id: 'connect-power-cable',
    name: 'Reconectar cabo de energia',
    targetComponentId: 'power-cable',
    requiredToolId: 'none',
    wrongToolMessage: 'Use a mão livre para conectar o cabo de alimentação.',
    successMessage: 'Cabo de alimentação reconectado à fonte.',
    preconditions: [
      {
        id: 'power-is-disconnected',
        check: (c) => !c.components['power-cable'].state.connected,
        failureMessage: 'O cabo de alimentação já está conectado.',
      },
      {
        id: 'case-must-be-closed',
        check: (c) => c.components['pc-case'].state.installed,
        failureMessage: 'Feche a tampa lateral do gabinete antes de reconectar a energia.',
      },
    ],
    stateEffects: { installed: true, connected: true, secured: true },
  },

  'open-pc-case': {
    id: 'open-pc-case',
    name: 'Abrir tampa lateral',
    targetComponentId: 'pc-case',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para soltar os parafusos da tampa lateral.',
    successMessage: 'Tampa lateral desparafusada e removida.',
    preconditions: [
      rulePowerDisconnected,
      {
        id: 'case-is-closed',
        check: (c) => c.components['pc-case'].state.installed,
        failureMessage: 'A tampa lateral já está aberta.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'close-pc-case': {
    id: 'close-pc-case',
    name: 'Fechar e parafusar tampa lateral',
    targetComponentId: 'pc-case',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para fixar a tampa lateral.',
    successMessage: 'Tampa lateral fechada e parafusada com segurança.',
    preconditions: [
      {
        id: 'case-is-open',
        check: (c) => !c.components['pc-case'].state.installed,
        failureMessage: 'A tampa lateral já está fechada.',
      },
      {
        id: 'all-internals-reassembled',
        check: (c) =>
          c.components.psu.state.installed &&
          c.components.motherboard.state.installed &&
          c.components['f-panel'].state.connected &&
          c.components.ram.state.installed &&
          c.components['cpu-cooler'].state.installed &&
          c.components.ssd.state.installed,
        failureMessage:
          'Reinstale todas as peças internas e reconecte o F-Panel antes de fechar o gabinete.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  // ================= F-PANEL =================
  'disconnect-f-panel': {
    id: 'disconnect-f-panel',
    name: 'Desconectar cabos do F-Panel',
    targetComponentId: 'f-panel',
    requiredToolId: 'none',
    wrongToolMessage: 'Use a mão livre para puxar os conectores do painel frontal sem entortar os pinos.',
    successMessage: 'Conectores F-Panel desconectados da placa-mãe.',
    preconditions: [
      rulePowerDisconnected,
      ruleCaseOpen,
      {
        id: 'f-panel-is-connected',
        check: (c) => c.components['f-panel'].state.connected,
        failureMessage: 'Os cabos do F-Panel já estão desconectados.',
      },
    ],
    stateEffects: { installed: false, connected: false, secured: false },
  },

  'connect-f-panel': {
    id: 'connect-f-panel',
    name: 'Conectar cabos do F-Panel',
    targetComponentId: 'f-panel',
    requiredToolId: 'none',
    wrongToolMessage: 'Use a mão livre para encaixar os conectores nos pinos do F-Panel.',
    successMessage: 'Conectores Power/Reset e LEDs encaixados na placa-mãe.',
    preconditions: [
      ruleCaseOpen,
      ruleMotherboardInstalled,
      {
        id: 'f-panel-is-disconnected',
        check: (c) => !c.components['f-panel'].state.connected,
        failureMessage: 'Os cabos do F-Panel já estão conectados.',
      },
    ],
    stateEffects: { installed: true, connected: true, secured: true },
  },

  // ================= MEMÓRIA RAM =================
  'remove-ram': {
    id: 'remove-ram',
    name: 'Remover memória RAM',
    targetComponentId: 'ram',
    requiredToolId: 'none',
    wrongToolMessage: 'Não use ferramentas metálicas! Libere as travas do slot com a mão livre.',
    successMessage: 'Travas liberadas e módulo de memória RAM removido.',
    preconditions: [
      rulePowerDisconnected,
      {
        id: 'ram-accessible',
        check: (c) => isComponentAccessible(c, 'ram'),
        failureMessage: 'Abra o gabinete para acessar a memória RAM.',
      },
      {
        id: 'ram-installed',
        check: (c) => c.components.ram.state.installed,
        failureMessage: 'A memória RAM já foi removida.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'install-ram': {
    id: 'install-ram',
    name: 'Instalar memória RAM',
    targetComponentId: 'ram',
    requiredToolId: 'none',
    wrongToolMessage: 'Use a mão livre para pressionar o módulo até travar no slot.',
    successMessage: 'Memória RAM encaixada e travada no slot.',
    preconditions: [
      ruleCaseOpen,
      ruleMotherboardInstalled,
      {
        id: 'ram-removed',
        check: (c) => !c.components.ram.state.installed,
        failureMessage: 'A memória RAM já está instalada.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  'clean-ram': {
    id: 'clean-ram',
    name: 'Limpar memória RAM',
    targetComponentId: 'ram',
    requiredToolId: 'antistatic-brush',
    wrongToolMessage: 'Use o Pincel Antiestático para higienizar a memória sem gerar descarga estática.',
    successMessage: 'Contatos e circuito da memória RAM higienizados.',
    preconditions: [
      {
        id: 'ram-must-be-removed',
        check: (c) => !c.components.ram.state.installed,
        failureMessage: 'Remova a memória RAM do slot antes de realizar a limpeza.',
      },
      {
        id: 'ram-not-cleaned',
        check: (c) => !c.components.ram.state.cleaned,
        failureMessage: 'A memória RAM já está limpa.',
      },
    ],
    stateEffects: { cleaned: true },
  },

  // ================= COOLER DO PROCESSADOR =================
  'remove-cooler': {
    id: 'remove-cooler',
    name: 'Remover cooler do processador',
    targetComponentId: 'cpu-cooler',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para soltar os parafusos do cooler.',
    successMessage: 'Cooler do processador removido da placa-mãe.',
    preconditions: [
      rulePowerDisconnected,
      {
        id: 'cooler-accessible',
        check: (c) => isComponentAccessible(c, 'cpu-cooler'),
        failureMessage: 'Abra o gabinete para acessar o cooler.',
      },
      {
        id: 'cooler-installed',
        check: (c) => c.components['cpu-cooler'].state.installed,
        failureMessage: 'O cooler já foi removido.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'install-cooler': {
    id: 'install-cooler',
    name: 'Instalar cooler do processador',
    targetComponentId: 'cpu-cooler',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para fixar o cooler sobre o processador.',
    successMessage: 'Cooler posicionado e parafusado na placa-mãe.',
    preconditions: [
      ruleCaseOpen,
      ruleMotherboardInstalled,
      {
        id: 'cooler-removed',
        check: (c) => !c.components['cpu-cooler'].state.installed,
        failureMessage: 'O cooler já está instalado.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  'clean-cooler': {
    id: 'clean-cooler',
    name: 'Limpar cooler do processador',
    targetComponentId: 'cpu-cooler',
    requiredToolId: 'air-blower',
    wrongToolMessage: 'Use o Soprador de Ar para remover a poeira acumulada nas aletas e pás.',
    successMessage: 'Dissipador e ventoinha do cooler limpos.',
    preconditions: [
      {
        id: 'cooler-must-be-removed',
        check: (c) => !c.components['cpu-cooler'].state.installed,
        failureMessage: 'Remova o cooler antes de aplicar o soprador de ar.',
      },
      {
        id: 'cooler-not-cleaned',
        check: (c) => !c.components['cpu-cooler'].state.cleaned,
        failureMessage: 'O cooler já foi limpo.',
      },
    ],
    stateEffects: { cleaned: true },
  },

  // ================= SSD =================
  'remove-ssd': {
    id: 'remove-ssd',
    name: 'Remover SSD',
    targetComponentId: 'ssd',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para soltar o parafuso de fixação do SSD.',
    successMessage: 'Unidade SSD removida.',
    preconditions: [
      rulePowerDisconnected,
      {
        id: 'ssd-accessible',
        check: (c) => isComponentAccessible(c, 'ssd'),
        failureMessage: 'Abra o gabinete para acessar o SSD.',
      },
      {
        id: 'ssd-installed',
        check: (c) => c.components.ssd.state.installed,
        failureMessage: 'O SSD já foi removido.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'install-ssd': {
    id: 'install-ssd',
    name: 'Instalar SSD',
    targetComponentId: 'ssd',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Selecione a Chave Phillips para parafusar o SSD.',
    successMessage: 'Unidade SSD instalada e fixada.',
    preconditions: [
      ruleCaseOpen,
      ruleMotherboardInstalled,
      {
        id: 'ssd-removed',
        check: (c) => !c.components.ssd.state.installed,
        failureMessage: 'O SSD já está instalado.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  'clean-ssd': {
    id: 'clean-ssd',
    name: 'Limpar SSD',
    targetComponentId: 'ssd',
    requiredToolId: 'antistatic-brush',
    wrongToolMessage: 'Use o Pincel Antiestático para limpar o SSD com segurança.',
    successMessage: 'Superfície e conectores do SSD higienizados.',
    preconditions: [
      {
        id: 'ssd-must-be-removed',
        check: (c) => !c.components.ssd.state.installed,
        failureMessage: 'Remova o SSD antes de higienizá-lo.',
      },
      {
        id: 'ssd-not-cleaned',
        check: (c) => !c.components.ssd.state.cleaned,
        failureMessage: 'O SSD já está limpo.',
      },
    ],
    stateEffects: { cleaned: true },
  },

  // ================= FONTE DE ALIMENTAÇÃO (PSU) =================
  'remove-psu': {
    id: 'remove-psu',
    name: 'Remover fonte de alimentação (PSU)',
    targetComponentId: 'psu',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Use a Chave Phillips para remover os parafusos traseiros da fonte.',
    successMessage: 'Fonte de alimentação removida do compartimento.',
    preconditions: [
      rulePowerDisconnected,
      {
        id: 'psu-accessible',
        check: (c) => isComponentAccessible(c, 'psu'),
        failureMessage: 'Abra o gabinete para acessar a fonte de alimentação.',
      },
      {
        id: 'psu-installed',
        check: (c) => c.components.psu.state.installed,
        failureMessage: 'A fonte de alimentação já foi removida.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'install-psu': {
    id: 'install-psu',
    name: 'Instalar fonte de alimentação (PSU)',
    targetComponentId: 'psu',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Use a Chave Phillips para parafusar a fonte no gabinete.',
    successMessage: 'Fonte de alimentação posicionada e parafusada.',
    preconditions: [
      ruleCaseOpen,
      {
        id: 'psu-removed',
        check: (c) => !c.components.psu.state.installed,
        failureMessage: 'A fonte já está instalada.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  'clean-psu': {
    id: 'clean-psu',
    name: 'Limpar fonte de alimentação (PSU)',
    targetComponentId: 'psu',
    requiredToolId: 'air-blower',
    wrongToolMessage: 'Use o Soprador de Ar para remover a poeira interna sem abrir a carcaça da fonte.',
    successMessage: 'Poeira removida da grade e ventoinha da fonte.',
    preconditions: [
      {
        id: 'psu-must-be-removed',
        check: (c) => !c.components.psu.state.installed,
        failureMessage: 'Retire a fonte do gabinete antes de soprar a poeira.',
      },
      {
        id: 'psu-not-cleaned',
        check: (c) => !c.components.psu.state.cleaned,
        failureMessage: 'A fonte de alimentação já está limpa.',
      },
    ],
    stateEffects: { cleaned: true },
  },

  // ================= PLACA-MÃE =================
  'remove-motherboard': {
    id: 'remove-motherboard',
    name: 'Remover placa-mãe',
    targetComponentId: 'motherboard',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Use a Chave Phillips para remover os parafusos de fixação da placa-mãe.',
    successMessage: 'Placa-mãe desparafusada e retirada do gabinete.',
    preconditions: [
      rulePowerDisconnected,
      ruleCaseOpen,
      {
        id: 'f-panel-must-be-disconnected',
        check: (c) => !c.components['f-panel'].state.connected,
        failureMessage:
          'Dependência pendente: desconecte os cabos do F-Panel antes de remover a placa-mãe.',
      },
      {
        id: 'board-children-must-be-removed',
        check: (c) =>
          !c.components.ram.state.installed &&
          !c.components['cpu-cooler'].state.installed &&
          !c.components.ssd.state.installed,
        failureMessage:
          'Remova a memória RAM, o cooler e o SSD antes de retirar a placa-mãe do gabinete.',
      },
      {
        id: 'motherboard-installed',
        check: (c) => c.components.motherboard.state.installed,
        failureMessage: 'A placa-mãe já foi removida.',
      },
    ],
    stateEffects: { installed: false, secured: false },
  },

  'install-motherboard': {
    id: 'install-motherboard',
    name: 'Instalar placa-mãe',
    targetComponentId: 'motherboard',
    requiredToolId: 'phillips-screwdriver',
    wrongToolMessage: 'Use a Chave Phillips para fixar a placa-mãe nos espaçadores do gabinete.',
    successMessage: 'Placa-mãe alinhada e parafusada no gabinete.',
    preconditions: [
      ruleCaseOpen,
      {
        id: 'motherboard-removed',
        check: (c) => !c.components.motherboard.state.installed,
        failureMessage: 'A placa-mãe já está instalada.',
      },
    ],
    stateEffects: { installed: true, secured: true },
  },

  'clean-motherboard': {
    id: 'clean-motherboard',
    name: 'Limpar placa-mãe',
    targetComponentId: 'motherboard',
    requiredToolId: 'antistatic-brush',
    wrongToolMessage: 'Use o Pincel Antiestático para remover a poeira dos slots e circuitos.',
    successMessage: 'Superfície e slots da placa-mãe higienizados.',
    preconditions: [
      {
        id: 'motherboard-must-be-removed',
        check: (c) => !c.components.motherboard.state.installed,
        failureMessage: 'Remova a placa-mãe do gabinete para higienizá-la por completo.',
      },
      {
        id: 'motherboard-not-cleaned',
        check: (c) => !c.components.motherboard.state.cleaned,
        failureMessage: 'A placa-mãe já foi limpa.',
      },
    ],
    stateEffects: { cleaned: true },
  },
};

export const PROCEDURE_LIST: Procedure[] = Object.values(PROCEDURES);

export function getProceduresForComponent(componentId: ComponentId): Procedure[] {
  return PROCEDURE_LIST.filter((proc) => proc.targetComponentId === componentId);
}