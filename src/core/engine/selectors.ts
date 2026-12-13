import type { ComponentId, ComputerState } from '../domain/entities';

/** Calcula dinamicamente se o componente está fisicamente acessível */
export function isComponentAccessible(
  computer: ComputerState,
  componentId: ComponentId
): boolean {
  const instance = computer.components[componentId];
  if (!instance) return false;

  // Se qualquer peça que bloqueia este componente ainda estiver instalada, não há acesso
  return instance.blockedBy.every(
    (blockerId) => !computer.components[blockerId]?.state.installed
  );
}

