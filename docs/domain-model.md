# Domain Model - Workshop M&M

## Vocabulário do domínio

- **Entity (Entidade de Domínio):** Objeto com identidade própria e ciclo de vida rastreável durante a sessão de simulação.
- **Value Object (Objeto de Valor):** Estrutura imutável definida exclusivamente pelos valores de seus atributos (ex.: estado de uma peça, resultado de execução ou predicado de regra).
- **Domain Selector / Rule (Seletor / Regra Pura):** Função determinística em TypeScript puro (`src/core`) sem dependências de interface, estado global (Zustand) ou motor 3D (Three.js).

## Entidades

### Entity-001 - Componente de computador

- **Nome:** ComponentDefinition e ComponentInstance
- **Responsabilidade:** `ComponentDefinition` define os metadados estáticos e técnicos de cada um dos 8 elementos interativos do hardware, enquanto `ComponentInstance` representa sua instância ativa na bancada com estado mutável e dependências de bloqueio.
- **Atributos relevantes:**
  - `id` (`ComponentId`: `"power-cable"`, `"pc-case"`, `"psu"`, `"motherboard"`, `"f-panel"`, `"ram"`, `"cpu-cooler"`, `"ssd"`)
  - `name` (Nome exibido ao usuário)
  - `category` (Categoria técnica: energia, estrutura, processamento, memória, armazenamento, conexão)
  - `description` / `function` (Descrição técnica exibida no painel inspetor)
  - `requiresCleaning` (Indica se integra os 5 componentes internos alvo de limpeza)
  - `cleaningTool` (`ToolId` compatível para limpeza, quando aplicável)
  - `state` (`ComponentState`: `installed`, `connected`, `secured`, `cleaned`)
  - `blockedBy` (`ComponentId[]`: lista de componentes que impedem o acesso físico enquanto instalados ou conectados)
- **Exemplo conceitual:**
  - `id`: `"ram"`
  - `name`: `"Memória RAM"`
  - `category`: `"Memória"`
  - `requiresCleaning`: `true`
  - `cleaningTool`: `"antistatic-brush"`
  - `state`: `{ installed: true, connected: true, secured: true, cleaned: false }`
  - `blockedBy`: `["pc-case"]`

### Entity-002 - Ferramenta

- **Nome:** Tool
- **Responsabilidade:** Identificar as opções disponíveis no inventário da oficina e restringir a execução de procedimentos às ferramentas tecnicamente compatíveis.
- **Atributos relevantes:**
  - `id` (`ToolId`: `"none"`, `"phillips-screwdriver"`, `"antistatic-brush"`, `"air-blower"`)
  - `name` (Nome da ferramenta: Mão Livre, Chave Phillips, Pincel Antiestático, Soprador de Ar)
  - `description` (Finalidade técnica na manutenção)
- **Exemplo conceitual:**
  - `id`: `"phillips-screwdriver"`
  - `name`: `"Chave Phillips"`
  - `description`: `"Utilizada para desparafusar e fixar tampa lateral, fonte, placa-mãe, cooler e SSD."`

### Entity-003 - Atividade

- **Nome:** Activity (Atividade 01: Limpeza Preventiva)
- **Responsabilidade:** Definir o escopo do cenário de treinamento no MVP, os 8 elementos interativos envolvidos e os critérios objetivos exigidos para aprovação.
- **Atributos relevantes:**
  - `id` (`"activity-cleaning-01"`)
  - `name` (`"Limpeza Preventiva"`)
  - `difficulty` (`"Iniciante"`)
  - `objective` (Desconectar energia, abrir gabinete, desmontar, limpar os 5 componentes internos, remontar e fechar o equipamento)
  - `targetCleaningComponents` (`["psu", "motherboard", "ram", "cpu-cooler", "ssd"]`)
- **Exemplo conceitual:**
  - `id`: `"activity-cleaning-01"`
  - `name`: `"Limpeza Preventiva"`
  - `difficulty`: `"Iniciante"`
  - `objective`: `"Realizar limpeza preventiva completa e remontagem segura do computador."`

### Entity-004 - Procedimentos

- **Nome:** Procedure
- **Responsabilidade:** Representar cada operação executável sobre um componente (desconectar, conectar, remover, instalar, limpar), vinculando a ferramenta exigida, os predicados de pré-condição e a função de transição de estado.
- **Atributos relevantes:**
  - `id` (Identificador único do procedimento)
  - `actionType` (`"disconnect"`, `"connect"`, `"remove"`, `"install"`, `"clean"`)
  - `componentId` (`ComponentId` alvo da operação)
  - `requiredTool` (`ToolId` exigida para execução)
  - `preconditions` (`PreconditionRule[]`: lista de regras tipadas avaliadas antes da mutação)
  - `failureMessage` (Orientação pedagógica retornada caso a ferramenta ou pré-condição falhe)
- **Exemplo conceitual:**
  - `id`: `"remove-motherboard"`
  - `actionType`: `"remove"`
  - `componentId`: `"motherboard"`
  - `requiredTool`: `"phillips-screwdriver"`
  - `preconditions`: Gabinete aberto, `f-panel` desconectado e `ram`, `cpu-cooler` e `ssd` removidos.

### Entity-005 - Sessão de simulação

- **Nome:** SimulationSession
- **Responsabilidade:** Manter o ciclo de vida da execução ativa na oficina, registrando o estado atual do computador, o histórico cronológico de tentativas e o relatório final de avaliação.
- **Atributos relevantes:**
  - `activityId` (Identificador da atividade em curso)
  - `computer` (`ComputerState`: estado completo dos 8 elementos interativos)
  - `history` (`ActionRecord[]`: registro de todas as ações válidas e inválidas executadas pelo usuário)
  - `evaluation` (`EvaluationReport | null`: relatório gerado ao encerrar a atividade)
  - `completed` (Indicador booleano de encerramento da sessão)
- **Exemplo conceitual:**
  - `activityId`: `"activity-cleaning-01"`
  - `computer`: Instância de `ComputerState` com os 8 componentes
  - `history`: `[{ procedureId: "disconnect-power-cable", success: true, ... }]`
  - `evaluation`: `null` (durante execução) ou objeto `EvaluationReport` (após validação)

### Entity-006 - Avaliação

- **Nome:** EvaluationReport e EvaluationCriterion
- **Responsabilidade:** Avaliar objetivamente o estado final do computador ao término da atividade por meio da função pura `evaluateSession`, consolidando critérios atendidos, pendências e resultado final.
- **Atributos relevantes:**
  - `passed` (Booleano indicando aprovação integral nos 3 critérios)
  - `score` / `passedCount` e `totalCount` (Contagem de critérios satisfeitos)
  - `criteria` (`EvaluationCriterion[]`: lista detalhada com `id`, `label`, `passed` e `details`)
  - `totalActions` e `invalidAttempts` (Métricas extraídas de `ActionRecord[]`)
- **Exemplo conceitual:**
  - Critério 1 (`"clean-internal-components"`): Limpeza preventiva concluída em `psu`, `motherboard`, `ram`, `cpu-cooler` e `ssd`.
  - Critério 2 (`"reassembly-and-connections"`): Todos os componentes reinstalados e `f-panel` reconectado.
  - Critério 3 (`"case-closed-and-powered"`): Tampa lateral (`pc-case`) instalada e cabo de alimentação (`power-cable`) reconectado.

### Entity-007 - Computador

- **Nome:** ComputerState
- **Responsabilidade:** Reunir o mapa completo das instâncias dos 8 componentes (`Record<ComponentId, ComponentInstance>`) e servir de base imutável para consultas de acessibilidade física (`isComponentAccessible`) e transições de estado.
- **Atributos relevantes:**
  - `components` (Mapa indexado por `ComponentId` contendo o `ComponentState` e o vetor `blockedBy` de cada item)
- **Exemplo conceitual:**
  - `isComponentAccessible(computer, "motherboard")`: Retorna `true` somente quando `pc-case` está removido (`installed: false`), `f-panel` está desconectado (`connected: false`) e `ram`, `cpu-cooler` e `ssd` estão removidos (`installed: false`).

## Objetos de valor

- **ComponentState**
  - **Significado:** Retrata a condição física e operacional instantânea de um elemento interativo.
  - **Atributos:** `installed: boolean`, `connected: boolean`, `secured: boolean`, `cleaned: boolean`.
  - **Critérios de igualdade:** Igualdade estrutural entre os quatro campos booleanos.
  - **Validações:** Alterado exclusivamente por procedimentos validados pelo motor de regras; ações inválidas preservam o objeto anterior sem mutação.

- **PreconditionRule**
  - **Significado:** Regra de validação tipada vinculada a um procedimento, substituindo expressões textuais genéricas por predicados verificáveis em tempo de compilação.
  - **Atributos:** `check: (computer: ComputerState) => boolean`, `failureMessage: string`.
  - **Critérios de igualdade:** Identidade funcional da regra dentro da definição do procedimento.
  - **Validações:** Todos os predicados da lista devem retornar `true` para que o procedimento seja autorizado.

- **ActionRecord**
  - **Significado:** Registro histórico imutável de uma tentativa de execução realizada pelo usuário na oficina.
  - **Atributos:** `procedureId: string`, `componentId: ComponentId`, `toolId: ToolId`, `success: boolean`, `message: string`, `timestamp: number`.
  - **Critérios de igualdade:** Identidade temporal (`timestamp`) combinada ao procedimento e resultado.
  - **Validações:** Registrado tanto em operações bem-sucedidas quanto em bloqueios pedagógicos.

- **ExecutionResult**
  - **Significado:** Retorno padronizado da execução de um procedimento pelo motor de domínio.
  - **Atributos:** `success: boolean`, `message: string`, `nextComputer: ComputerState`, `record: ActionRecord`.
  - **Critérios de igualdade:** Igualdade estrutural dos atributos de retorno.
  - **Validações:** Quando `success` é `false`, `nextComputer` deve ser estritamente idêntico ao `ComputerState` de entrada.

## Relacionamentos

- **ComputerState -> ComponentInstance (1 para 8):** Um `ComputerState` agrega exatamente os 8 elementos interativos definidos no MVP (`power-cable`, `pc-case`, `psu`, `motherboard`, `f-panel`, `ram`, `cpu-cooler`, `ssd`).
- **ComponentInstance -> ComponentDefinition (N para 1):** Cada instância referencia os metadados estáticos da definição correspondente via `ComponentId`.
- **ComponentInstance -> ComponentInstance (`blockedBy`, N para N):** Relacionamento direcionado de dependência física avaliado dinamicamente por `isComponentAccessible(computer, componentId)`.
- **Procedure -> ComponentDefinition e Tool (N para 1):** Cada procedimento atua sobre um `ComponentId` específico e exige exatamente um `ToolId`.
- **SimulationSession -> ComputerState e EvaluationReport (1 para 1):** Cada sessão mantém uma instância ativa de `ComputerState`, uma lista ordenada de `ActionRecord` (1 para N) e, ao final, um `EvaluationReport`.

## Agregados e limites transacionais

- **Raiz do agregado:** `SimulationSession` (contendo `ComputerState` como núcleo transacional do hardware).
- **Objetos contidos:** Mapa de `ComponentInstance` (`ComponentState` e `blockedBy`), lista `history` (`ActionRecord[]`) e `EvaluationReport`.
- **Invariantes que precisam ser mantidas juntas:**
  - Nenhuma operação interna pode ocorrer enquanto `power-cable` estiver conectado e `pc-case` instalado.
  - `motherboard` não pode ser removida enquanto `f-panel` estiver conectado ou enquanto `ram`, `cpu-cooler` ou `ssd` estiverem instalados.
  - Componentes filhos (`ram`, `cpu-cooler`, `ssd`, `f-panel`) não podem ser instalados ou conectados enquanto `motherboard` estiver removida.
  - Operações rejeitadas nunca alteram o `ComputerState`.
- **Operações permitidas:** Executar procedimento validado (`executeProcedure`), consultar acessibilidade (`isComponentAccessible`) e avaliar sessão (`evaluateSession`).

## Estados e transições

- **Estados possíveis por componente (`ComponentState`):**
  - Estado inicial padrão: `{ installed: true, connected: true, secured: true, cleaned: false }`.
  - Estado desconectado (`power-cable`, `f-panel`): `connected` alterna entre `true` e `false`.
  - Estado removido (`pc-case`, `psu`, `motherboard`, `ram`, `cpu-cooler`, `ssd`): `installed` alterna entre `true` e `false` (acompanhado de `secured` e `connected`).
  - Estado higienizado (`psu`, `motherboard`, `ram`, `cpu-cooler`, `ssd`): `cleaned` transiciona de `false` para `true` (irreversível durante a sessão).
- **Eventos que causam transição:** Solicitação de execução de um `Procedure` válido com a `Tool` correspondente selecionada.
- **Transições permitidas:**
  - `power-cable`: Conectado <-> Desconectado (com Mão Livre; reconexão exige `pc-case` instalado).
  - `pc-case`: Instalado <-> Removido (com Chave Phillips; remoção exige `power-cable` desconectado).
  - `f-panel`: Conectado <-> Desconectado (com Mão Livre; exige `pc-case` removido e `motherboard` instalada).
  - `ram`, `cpu-cooler`, `ssd`, `psu`, `motherboard`: Instalado <-> Removido e Sujo -> Limpo (respeitando `isComponentAccessible` e a ferramenta compatível).
- **Transições proibidas:**
  - Abrir `pc-case` com `power-cable` conectado (`BR-001`).
  - Remover `motherboard` com `f-panel` conectado ou com `ram`, `cpu-cooler` ou `ssd` instalados (`BR-002`, `BR-003`).
  - Limpar qualquer componente inacessível ou com ferramenta incompatível (`BR-004`, `BR-005`).
  - Reinstalar componentes filhos sem a `motherboard` instalada (`BR-006`).
- **Efeitos colaterais:** Registro obrigatório de `ActionRecord` no histórico da sessão e disparo da animação visual (`AnimatedPart` com trava `isAnimating` de 500 ms) na camada de apresentação.

## Regras de negócio

- **BR-001:** Implementada como predicado na remoção de `pc-case` verificando `!computer.components["power-cable"].state.connected`.
- **BR-002 e BR-003:** Implementadas via vetor `blockedBy` em cada `ComponentInstance`, função pura `isComponentAccessible(computer, componentId)` e predicados específicos na remoção da `motherboard`.
- **BR-004:** Validada comparando `selectedTool === procedure.requiredTool` antes de avaliar pré-condições de estado.
- **BR-005:** Validada nos procedimentos de limpeza exigindo gabinete aberto, acessibilidade física (`isComponentAccessible`) e ferramenta correta (`antistatic-brush` ou `air-blower`).
- **BR-006:** Validada nos procedimentos de instalação garantindo que o componente esteja removido e sua base estrutural (`motherboard` ou gabinete) esteja instalada.
- **BR-007:** Implementada na função pura `evaluateSession` por meio dos 3 critérios objetivos do `EvaluationReport`.
- **BR-008:** Garantida pela imutabilidade das funções de domínio em `src/core`, retornando o mesmo `ComputerState` quando `success` é `false`.
- **BR-009:** Garantida pela modelagem declarativa de pré-condições locais por peça, sem máquina de estados linear rígida.
- **BR-010:** Garantida pelo armazenamento exclusivo em memória na store Zustand (`useWorkshopStore`), sem persistência externa.

## Questões pendentes

Nenhuma pendência aberta para o modelo de domínio do MVP. Futuras expansões (como diagnóstico de defeitos na Atividade 02 ou múltiplos modelos de hardware) introduzirão atributos de integridade funcional (`faulty`, `diagnosticTested`) sobre a mesma estrutura base de `ComponentInstance`.
