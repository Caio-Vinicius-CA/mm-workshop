# M&M Workshop (v1.0 MVP)

Simulador web interativo em 3D para treinamento de montagem, desmontagem, limpeza preventiva e remontagem de computadores. Desenvolvido para apoiar estudantes e instrutores de Montagem e Manutenção de Computadores com prática segura diretamente no navegador.

## Escopo do MVP (Atividade 01: Limpeza Preventiva)

O sistema implementa o fluxo completo de manutenção preventiva em um ambiente 3D híbrido, permitindo liberdade na ordem de execução desde que sejam respeitadas as travas de segurança elétrica e dependências físicas entre peças.

### Elementos Interativos (8)

1. **Cabo de Alimentação (`power-cable`):** Trava global de segurança elétrica antes da abertura do gabinete.
2. **Tampa Lateral do Gabinete (`pc-case`):** Controla o acesso ao interior do computador.
3. **Fonte de Alimentação (`psu`):** Remoção, limpeza com soprador de ar e reinstalação.
4. **Placa-Mãe (`motherboard`):** Remoção (após desconectar F-Panel e remover componentes montados), limpeza com pincel antiestático e reinstalação.
5. **Conectores do Painel Frontal (`f-panel`):** Desconexão e reconexão manual que bloqueiam a retirada da placa-mãe enquanto conectados.
6. **Memória RAM (`ram`):** Remoção manual, limpeza com pincel antiestático e reinstalação.
7. **Cooler do Processador (`cpu-cooler`):** Remoção com chave Phillips, limpeza com soprador de ar e reinstalação.
8. **Unidade SSD (`ssd`):** Remoção com chave Phillips, limpeza com pincel antiestático e reinstalação.

### Ferramentas Disponíveis (4)

- **Mão Livre (`none`):** Desconexão de cabos e manipulação de travas da memória RAM.
- **Chave Phillips (`phillips-screwdriver`):** Remoção e fixação da tampa lateral, fonte, placa-mãe, cooler e SSD.
- **Pincel Antiestático (`antistatic-brush`):** Limpeza da placa-mãe, memória RAM e SSD.
- **Soprador de Ar (`air-blower`):** Limpeza da fonte de alimentação e do cooler do processador.

## Arquitetura e Stack Tecnológica

- **Front-end:** React, TypeScript estrito e Vite
- **Estilização:** Tailwind CSS e Lucide-React
- **Gráficos 3D:** Three.js, React Three Fiber (`@react-three/fiber`) e Drei (`@react-three/drei`)
- **Estado e Navegação:** Zustand (`useWorkshopStore`)
- **Estrutura Modular:**
  - `src/core`: Entidades, predicados tipados de pré-condição, cálculo dinâmico de acessibilidade (`blockedBy`) e avaliador objetivo (`evaluateSession`) em TypeScript puro.
  - `src/data`: Catálogo dos 8 componentes, 4 ferramentas e procedimentos da Atividade 01.
  - `src/store`: Orquestração da sessão, navegação entre telas (`menu`, `workshop`, `evaluation`) e trava de sincronismo de animação (`isAnimating`).
  - `src/three`: Cena 3D híbrida combinando modelos `.glb` (`GltfModel` com clonagem de material por instância) e malhas procedurais animadas via interpolação (`AnimatedPart`).
  - `src/features`: Telas da aplicação, inventário de ferramentas e painel inspetor de componentes.

## Como Executar Localmente

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Gerar build de produção
npm run build
```

## Documentação do Projeto

Os artefatos técnicos e decisões arquiteturais do projeto estão organizados na pasta `docs/`:

- [Product Brief](./docs/product-brief.md)
- [Especificação de Requisitos](./docs/requirements.md)
- [Casos de Uso](./docs/use-cases.md)
- [Modelo de Domínio](./docs/domain-model.md)
- [Arquitetura e Estrutura](./docs/architecture.md)
- [Registros de Decisão Arquitetural (ADRs)](./docs/architecture-adr.md)

## Roadmap (Próximas Versões)

- **v1.1:** Refinamento visual dos modelos 3D (substituição gradual das geometrias procedurais provisórias de gabinete e cabos por modelos `.glb` dedicados).
- **v2.0:** Expansão para a Atividade 02 (Diagnóstico de Falhas e Testes de Bancada), persistência de progresso e suporte a múltiplos perfis de hardware.
