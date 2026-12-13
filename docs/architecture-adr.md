# Artefato I - ADR (Architecture Decision Record)

Este documento registra as decisões arquiteturais consolidadas durante o desenvolvimento do MVP do **M&M Workshop**, preservando contexto, alternativas avaliadas, justificativas e trade-offs aceitos.

---

## ADR-001 - React + TypeScript + Vite

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-002, ADR-003, ADR-004
- **Resumo:** Adotar React com TypeScript estrito, Vite e Tailwind CSS como base da aplicação web.

### Contexto

O M&M Workshop precisa rodar diretamente no navegador como uma Single Page Application (SPA) responsiva, desenvolvida dentro de um prazo restrito de 7 dias para entrega do MVP, exigindo ciclo rápido de feedback e segurança de tipos entre o motor de regras e a interface.

### Forças e requisitos

- Tempo de build e recarregamento instantâneo durante o desenvolvimento e calibração da cena 3D.
- Tipagem estática rigorosa para garantir integridade entre `ComponentId`, `ToolId`, regras de domínio e componentes visuais.
- Estilização ágil e responsiva sem sobrecarga de runtime.

### Alternativas consideradas

1. **Next.js (App Router):** Oferece SSR e roteamento baseado em arquivos, mas adiciona complexidade desnecessária para uma aplicação 100% client-side centrada em WebGL e sem necessidade de SEO por página.
2. **JavaScript puro com bundlers tradicionais:** Reduz configuração inicial, porém aumenta o risco de erros silenciosos ao manipular estados e identificadores de hardware.
3. **React + TypeScript + Vite + Tailwind CSS:** Ambiente leve, com inicialização imediata, tipagem forte e ecossistema maduro para WebGL.

### Decisão

Utilizar **React + TypeScript + Vite**, acompanhado de **Tailwind CSS** para construção da interface de usuário.

### Justificativa

Maximiza a produtividade no ciclo curto do MVP, garante verificação em tempo de compilação para todas as regras do simulador e mantém o bundle enxuto.

### Consequências positivas

- Detecção imediata de inconsistências nos IDs de componentes e ferramentas via TypeScript.
- Hot Module Replacement (HMR) instantâneo ao ajustar posições 3D e regras de negócio.

### Consequências negativas e riscos

- Ausência de renderização no servidor (SSR) nativa, aceitável pois o núcleo da aplicação depende integralmente de WebGL no cliente.

### Validação

Compilação limpa via `tsc` e `npm run build` sem erros de tipagem, com inicialização fluida da interface no navegador.

### Condições para revisão

Caso futuras versões exijam páginas públicas indexáveis por buscadores, portal institucional extenso ou APIs backend acopladas no mesmo repositório.

---

## ADR-002 - React Three Fiber + Three.js

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-001, ADR-004, ADR-005
- **Resumo:** Utilizar React Three Fiber (R3F) e Drei sobre Three.js para construir a cena 3D interativa de forma declarativa.

### Contexto

A oficina exige renderização 3D em tempo real com suporte a clique e hover individual em peças, controles de órbita de câmera, iluminação, carregamento assíncrono de modelos e animações suaves de deslocamento.

### Forças e requisitos

- Integração natural com o ciclo de vida e estado do React.
- Suporte nativo a eventos de ponteiro (`onClick`, `onPointerOver`, `onPointerOut`) nas malhas 3D.
- Facilidade para animar transições frame a frame via hook `useFrame`.

### Alternativas consideradas

1. **Three.js imperativo puro:** Dá controle total de baixo nível, mas exige gerenciamento manual de montagem, desmontagem, listeners de eventos e sincronização imperativa com a UI React.
2. **Babylon.js:** Motor 3D completo, porém mais pesado e com integração menos idiomática ao ecossistema React.
3. **React Three Fiber + `@react-three/drei`:** Permite compor a cena 3D como árvore de componentes React reativos ao estado.

### Decisão

Adotar **React Three Fiber** e **`@react-three/drei`** sobre **Three.js**, encapsulando as animações de movimento no componente `AnimatedPart` por meio de interpolação linear (`lerp`) em `useFrame`.

### Justificativa

Reduz drasticamente o código boilerplate de sincronização entre UI e cena 3D, permitindo que cada componente do computador reaja diretamente ao seu `ComponentState`.

### Consequências positivas

- Eventos de seleção e hover integrados diretamente às peças 3D.
- Animações suaves e determinísticas entre posições instaladas e removidas com `AnimatedPart`.

### Consequências negativas e riscos

- Necessidade de gerenciar cuidadosamente a clonagem de materiais por instância e o descarte de recursos GPU para evitar efeitos colaterais compartilhados.

### Validação

Interação estável com os 8 elementos interativos na cena 3D, controles de câmera responsivos e transições visuais suaves durante remoção e instalação.

### Condições para revisão

Se a complexidade gráfica evoluir para simulações físicas rígidas avançadas ou cenas com dezenas de milhares de polígonos simultâneos que exijam engine dedicada.

---

## ADR-003 - Zustand

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-001, ADR-002, ADR-004
- **Resumo:** Centralizar o estado da sessão, a navegação entre telas e o sincronismo de animações em uma store Zustand (`useWorkshopStore`).

### Contexto

A aplicação precisa compartilhar o estado do computador (`ComputerState`), o componente selecionado, a ferramenta ativa, o histórico de ações, a tela atual (`"menu"`, `"workshop"`, `"evaluation"`) e o bloqueio de cliques durante animações tanto na UI HTML quanto dentro do `<Canvas>` do React Three Fiber.

### Forças e requisitos

- Acesso direto ao estado dentro e fora da árvore React (incluindo callbacks de animação e seletores pontuais).
- Evitar re-renderizações desnecessárias na cena 3D quando apenas elementos periféricos da UI mudam.
- Controlar a navegação entre as 3 telas sem adicionar bibliotecas externas de roteamento.

### Alternativas consideradas

1. **React Context API + `useReducer`:** Nativo, mas propenso a re-renderizações amplas e problemas de propagação de contexto através da fronteira do `<Canvas>` do R3F.
2. **Redux Toolkit:** Robusto, porém verboso demais para o escopo e prazo do MVP.
3. **Zustand:** Minimalista, sem necessidade de Providers envoltórios e com seletores granulares.

### Decisão

Utilizar **Zustand** (`useWorkshopStore`) como fonte única de estado da sessão, controlando também a navegação entre as telas `"menu"`, `"workshop"` e `"evaluation"` e a trava `isAnimating` (com fallback temporizado de 500 ms).

### Justificativa

Elimina conflitos de contexto com o React Three Fiber, evita dependências externas de roteamento para apenas 3 estados de tela e protege a integridade da simulação contra cliques concorrentes durante animações.

### Consequências positivas

- Código de estado conciso, legível e facilmente testável.
- Sincronização segura entre domínio e cena 3D via `isAnimating` com fallback garantido de 500 ms.

### Consequências negativas e riscos

- Concentração do controle de navegação e sessão na mesma store exige disciplina na organização das ações para não misturar regras de domínio com controle de UI.

### Validação

Transições fluidas entre `"menu"`, `"workshop"` e `"evaluation"` e ausência de sobreposição de animações ao clicar repetidamente nas peças.

### Condições para revisão

Caso o sistema passe a exigir URLs compartilháveis (deep linking), histórico de navegação do navegador ou múltiplas sessões paralelas.

---

## ADR-004 - Arquitetura modular em camadas

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-001, ADR-002, ADR-003
- **Resumo:** Separar estritamente o domínio puro (`src/core`), os dados estáticos (`src/data`), a store (`src/store`), a camada 3D (`src/three`) e as telas/componentes de UI (`src/features`).

### Contexto

Misturar regras de validação de hardware diretamente dentro de componentes React ou malhas 3D tornaria o sistema frágil, difícil de depurar e custoso para evoluir com novas atividades no futuro.

### Forças e requisitos

- Isolamento total das regras de negócio e pré-condições de hardware em TypeScript puro.
- Facilidade para testar e evoluir critérios de avaliação sem renderizar WebGL.
- Fronteiras claras entre dados, regras, estado e apresentação.

### Alternativas consideradas

1. **Estrutura plana orientada a componentes UI:** Rápida nos primeiros minutos, mas acopla regras de hardware aos cliques da cena 3D.
2. **Clean Architecture / Hexagonal completa com múltiplas camadas de abstração:** Excesso de interfaces e adaptadores para um MVP de 7 dias.
3. **Arquitetura modular em camadas enxutas (`core`, `data`, `store`, `three`, `features`):** Equilibra isolamento de domínio e simplicidade operacional.

### Decisão

Organizar o código-fonte nas seguintes camadas unidirecionais:

- `src/core`: Entidades, tipos, regras de pré-condição tipadas, seletor `isComponentAccessible` e avaliador `evaluateSession` em TypeScript puro (zero dependências de React, Three.js ou Zustand).
- `src/data`: Catálogo dos 8 elementos interativos, 4 ferramentas e definições de procedimentos da Atividade 01.
- `src/store`: Orquestração da sessão, navegação e trava `isAnimating` via Zustand.
- `src/three`: Cena 3D, `GltfModel`, `AnimatedPart` e geometrias procedurais.
- `src/features`: Telas (`menu`, `workshop`, `evaluation`), inventário de ferramentas e inspetor técnico.

### Justificativa

Garante que toda a lógica pedagógica e de integridade do computador permaneça independente de biblioteca gráfica, permitindo evolução segura para novas atividades.

### Consequências positivas

- Regras de domínio determinísticas e livres de efeitos colaterais de renderização.
- Manutenção localizada: ajustes visuais ficam restritos a `src/three` e regras ficam restritas a `src/core` e `src/data`.

### Consequências negativas e riscos

- Exige disciplina para não importar tipos ou utilitários de Three.js dentro de `src/core` ou `src/data`.

### Validação

Inspeção de dependências confirmando zero importações de `react`, `three`, `@react-three/fiber` ou `zustand` dentro de `src/core`.

### Condições para revisão

Se o projeto crescer para dezenas de atividades distintas, podendo evoluir para módulos agrupados por domínio/atividade mantendo o núcleo puro.

---

## ADR-005 - Modelos GLB/GLTF e abordagem 3D híbrida

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-002, ADR-004
- **Resumo:** Padronizar ativos 3D externos no formato `.glb` combinados a geometrias procedurais em React Three Fiber para conectores e estrutura base.

### Contexto

Modelar todas as peças complexas de hardware proceduralmente resultaria em baixa fidelidade visual, enquanto modelar cada cabo flexível ou estrutura provisória externamente atrasaria a entrega do MVP de 7 dias.

### Forças e requisitos

- Fidelidade visual reconhecível para os componentes principais de hardware.
- Agilidade para representar cabos e conectores interativos (`power-cable`, `f-panel`) e a estrutura do gabinete.
- Feedback visual claro de seleção (hover/ativo) e estado de limpeza (sujo vs. limpo) por instância.

### Alternativas consideradas

1. **100% Procedural em Three.js:** Rápido para formas geométricas simples, mas visualmente pobre para placa-mãe, cooler e memória RAM.
2. **100% Modelos `.glb` externos:** Alta fidelidade visual, porém inviável no prazo curto para modelar cabos animados e ajustar encaixes mecânicos complexos.
3. **Abordagem híbrida (`.glb` + geometrias procedurais):** Utiliza modelos `.glb` para peças principais e malhas procedurais para cabos e gabinete.

### Decisão

Adotar uma **abordagem híbrida na camada 3D**:

- Carregar modelos externos em `public/models/` via componente `GltfModel` (`ram_stick.glb`, `ssd.glb`, `psu.glb`, `cpu_cooler.glb` e `motherboard.glb`).
- Utilizar geometrias procedurais em React Three Fiber para `power-cable`, `f-panel` e a estrutura provisória do gabinete.
- Clonar materiais por instância dentro de `GltfModel` para aplicar destaque emissivo (hover/seleção) e transição visual de cor/rugosidade entre os estados sujo e limpo sem afetar outras malhas.

### Justificativa

Entrega realismo visual onde o olhar do estudante se concentra (placa-mãe, RAM, SSD, cooler e fonte) enquanto mantém total controle paramétrico sobre cabos e gabinete dentro do prazo do MVP.

### Consequências positivas

- Equilíbrio ideal entre qualidade visual e velocidade de entrega.
- Feedback visual imediato de limpeza e seleção diretamente nos materiais das peças.

### Consequências negativas e riscos

- A clonagem de materiais por instância aumenta levemente o consumo de memória de vídeo, sendo totalmente controlado pelo número reduzido de 8 elementos na cena.
- Necessidade de calibração manual de `scale`, `rotation` e `installedPosition` entre os modelos `.glb` e a estrutura procedural do gabinete.

### Validação

Carregamento completo dos 5 arquivos `.glb` sem falhas de renderização e transição visual perceptível entre estado sujo e limpo.

### Condições para revisão

Quando houver disponibilidade de um modelo `.glb` completo e otimizado para o gabinete e cabos, substituindo gradualmente as geometrias procedurais provisórias.

---

## ADR-006 - Dados locais sem persistência

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-003, ADR-004
- **Resumo:** Manter definições de hardware em código e o estado da simulação exclusivamente em memória durante a sessão ativa.

### Contexto

O foco principal do MVP é validar a mecânica pedagógica de desmontagem, limpeza e remontagem em 3D. Construir autenticação, banco de dados remoto ou sincronização offline consumiria tempo crítico sem agregar valor direto à experiência de simulação da Atividade 01.

### Forças e requisitos

- Zero infraestrutura de backend ou banco de dados para deploy do MVP.
- Reinicialização instantânea e limpa da bancada a cada nova tentativa.

### Alternativas consideradas

1. **Backend com banco de dados e autenticação:** Permite histórico multi-dispositivo, mas extrapola o escopo e o prazo de 7 dias.
2. **Persistência automática em `localStorage`:** Evita perda em recarregamentos acidentais, porém exige versionamento de esquema de estado para não quebrar sessões salvas durante atualizações rápidas.
3. **Dados locais estáticos e estado efêmero em memória:** Simplicidade máxima e estado sempre consistente ao iniciar.

### Decisão

Armazenar o catálogo da atividade em estruturas tipadas locais (`src/data`) e manter a `SimulationSession` exclusivamente em memória via Zustand (`useWorkshopStore`), reiniciando o estado ao recarregar a página ou iniciar nova sessão.

### Justificativa

Elimina custos de infraestrutura, complexidade de migração de dados e falhas de dessincronização durante o MVP.

### Consequências positivas

- Deploy estático simples e rápido.
- Garantia de que toda nova sessão inicia em estado válido e padronizado.

### Consequências negativas e riscos

- O progresso da atividade em andamento é perdido caso o usuário feche ou atualize a aba do navegador.

### Validação

Execução completa do ciclo menu -> oficina -> avaliação -> reinício sem dependência de rede após o carregamento dos ativos estáticos.

### Condições para revisão

Quando o produto evoluir para suporte a turmas, acompanhamento de desempenho de alunos por professores ou múltiplas atividades progressivas.

---

## ADR-007 - Atividades baseadas em dependências

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-004, ADR-008
- **Resumo:** Modelar o fluxo da atividade por meio de dependências físicas (`blockedBy`) e predicados tipados (`PreconditionRule`) em vez de uma sequência linear rígida.

### Contexto

Na manutenção real de computadores, existem ordens obrigatórias por restrição física ou de segurança (como desconectar a energia antes de abrir o gabinete ou remover a RAM antes da placa-mãe), mas também existe liberdade para escolher qual peça remover ou limpar primeiro quando não há bloqueio entre elas.

### Forças e requisitos

- Permitir liberdade operacional realista ao estudante sem comprometer a validade técnica.
- Fornecer mensagens pedagógicas específicas explicando exatamente por que uma ação foi bloqueada.
- Evitar parsers frágeis baseados em strings para validar pré-condições.

### Alternativas consideradas

1. **Tutorial linear passo a passo (máquina de estados rígida):** Obriga uma única ordem fixa de cliques, reduzindo o raciocínio técnico do aluno.
2. **Parser genérico de expressões em string nas regras:** Flexível em arquivos JSON, mas sem verificação de tipos em tempo de compilação e propenso a erros de sintaxe.
3. **Grafo de dependências (`blockedBy`) + predicados tipados em TypeScript (`PreconditionRule`):** Combina validação em tempo de compilação com flexibilidade de execução.

### Decisão

Implementar cada pré-condição como um predicado tipado (`check: (computer: ComputerState) => boolean`) acompanhado de `failureMessage` pedagógica, complementado pelo vetor `blockedBy: ComponentId[]` avaliado dinamicamente pelo seletor puro `isComponentAccessible(computer, componentId)`.

### Justificativa

Oferece segurança de tipos absoluta, elimina erros de sintaxe em regras e proporciona feedback educacional preciso sempre que o estudante tenta pular uma etapa crítica.

### Consequências positivas

- O estudante pode desmontar e limpar `ram`, `cpu-cooler`, `ssd` e `psu` em qualquer ordem válida após abrir o gabinete.
- Bloqueios como tentar abrir o gabinete com `power-cable` conectado ou remover `motherboard` com `f-panel` conectado geram orientações claras.

### Consequências negativas e riscos

- A criação de novas atividades requer escrever funções predicado em TypeScript em vez de apenas editar arquivos puramente declarativos.

### Validação

Testes manuais confirmando que ordens válidas alternativas funcionam livremente e que qualquer violação física é bloqueada com a mensagem esperada.

### Condições para revisão

Caso se deseje permitir que professores criem atividades customizadas por meio de um editor visual ou arquivos externos sem recompilar o código.

---

## ADR-008 - Ferramentas por inventário

- **Status:** Accepted
- **Data:** 2026-12-13
- **Responsável:** Equipe de Engenharia e Arquitetura (M&M Workshop)
- **Decisões relacionadas:** ADR-003, ADR-007
- **Resumo:** Padronizar a interação operacional exigindo a seleção explícita da ferramenta compatível no inventário antes de executar procedimentos.

### Contexto

Parte essencial do aprendizado de montagem e manutenção consiste em selecionar a ferramenta adequada para cada operação (evitando, por exemplo, usar soprador de ar onde se exige pincel antiestático ou tentar desparafusar componentes com a mão livre).

### Forças e requisitos

- Reforçar o hábito técnico de escolha correta de ferramenta para cada tipo de componente.
- Manter a interface simples e intuitiva com um conjunto enxuto de opções no MVP.

### Alternativas consideradas

1. **Seleção automática da ferramenta ao clicar na peça:** Agiliza o clique, mas elimina o desafio pedagógico de saber qual ferramenta usar.
2. **Menu contextual complexo por peça com dezenas de itens:** Aumenta a carga cognitiva e o tempo de implementação.
3. **Inventário fixo com 4 opções explícitas (`none`, `phillips-screwdriver`, `antistatic-brush`, `air-blower`):** Simples, direto e pedagogicamente eficaz.

### Decisão

Implementar um inventário persistente na tela da oficina contendo as 4 opções consolidadas (`"none"`, `"phillips-screwdriver"`, `"antistatic-brush"` e `"air-blower"`), validando `selectedTool === procedure.requiredTool` antes de executar qualquer procedimento.

### Justificativa

Transforma a escolha da ferramenta em parte ativa da avaliação cognitiva do estudante, mantendo uma curva de aprendizado imediata.

### Consequências positivas

- Previne ações acidentais e reforça boas práticas de manutenção (como diferenciar o uso de pincel antiestático e soprador de ar).
- Interface limpa com apenas 4 estados de ferramenta.

### Consequências negativas e riscos

- Exige um clique adicional para trocar de ferramenta entre operações distintas (ex.: trocar de Chave Phillips para Pincel Antiestático).

### Validação

Tentativas de execução com ferramenta incompatível são bloqueadas pelo motor de regras e exibem a orientação da ferramenta correta sem alterar o estado do computador.

### Condições para revisão

Se futuras atividades introduzirem ferramentas de diagnóstico elétrico (como multímetro ou testador de fonte) ou consumíveis (como pasta térmica), exigindo categorização no inventário.
