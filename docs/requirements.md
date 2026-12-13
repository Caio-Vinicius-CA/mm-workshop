# Especificação de Requisitos - Workshop M&M

## 1. Convenções e Prioridades

- **FR:** Requisito Funcional
- **NFR:** Requisito Não Funcional
- **AC:** Critério de Aceitação
- **Prioridade (MoSCoW):** Must (Obrigatório no MVP) | Should (Desejável) | Won't (Fora desta versão)
- **BR:** Regras de negócio

---

## 2. Requisitos Funcionais (FR)

### FR-001 - Tela de abertura (Splash Screen)

- **Descrição:** O sistema deve iniciar com uma Splash Screen com a logo do software.
- **Prioridade:** Won't (Fora desta versão: no MVP a aplicação inicializa diretamente na tela de Menu Principal para agilizar o acesso à simulação).
- **Critérios de Aceitação (AC):**
  - Adiado para versões futuras; o carregamento inicial ocorre diretamente na transição para a oficina 3D.

### FR-002 - Menu Principal

- **Descrição:** O sistema deve apresentar a tela inicial (`menu`) com a atividade disponível no MVP (Atividade 01: Limpeza Preventiva), exibindo sua descrição, objetivos e botão para iniciar a sessão na oficina.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Exibe o título, o nível de dificuldade e os objetivos da Atividade 01.
  - O botão de início atualiza a navegação na store e direciona o usuário para a tela de oficina (`workshop`).

### FR-003 - Oficina de Montagem e Manutenção

- **Descrição:** O sistema deve apresentar na tela `workshop` um gabinete de computador inicialmente montado e energizado, permitindo que o usuário inspecione e interaja com os componentes externos e internos conforme as regras técnicas.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - O estado inicial carrega os 8 elementos interativos devidamente instalados e conectados, incluindo o cabo de alimentação conectado.
  - O usuário consegue alternar ferramentas, selecionar peças e executar procedimentos respeitando as travas de segurança e dependências.

### FR-004 - Desmontagem

- **Descrição:** Permitir desconectar cabos e remover componentes respeitando dependências físicas e bloqueios técnicos.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - O sistema valida as pré-condições tipadas antes de permitir qualquer desconexão ou remoção.
  - Enquanto um componente possuir itens bloqueadores (`blockedBy`) instalados ou conectados (como o `f-panel` ou componentes montados sobre a `motherboard`), a remoção é bloqueada com mensagem pedagógica.

### FR-005 - Montagem

- **Descrição:** Permitir reinstalar componentes removidos e reconectar cabos respeitando a ordem técnica inversa de dependência.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Um componente só pode ser reinstalado se o seu suporte base estiver instalado (ex.: `ram`, `cpu-cooler` e `ssd` exigem a `motherboard` instalada).
  - Conexões como `f-panel` e `power-cable` só podem ser refeitas quando seus respectivos componentes de destino estiverem devidamente instalados.

### FR-006 - Limpeza

- **Descrição:** Permitir executar procedimentos de limpeza preventiva nos componentes internos utilizando a ferramenta compatível e garantindo acessibilidade física.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Permite limpar os 5 componentes internos alvo da atividade (`psu`, `motherboard`, `ram`, `cpu-cooler` e `ssd`).
  - Exige a ferramenta específica de cada peça (`antistatic-brush` para placa-mãe, RAM e SSD; `air-blower` para fonte e cooler) e bloqueia a limpeza caso o componente esteja fisicamente inacessível.
  - Atualiza o estado `cleaned` do componente e altera seu feedback visual na cena 3D (transição de cor e rugosidade do material).

### FR-007 - Animações

- **Descrição:** Representar visualmente as operações de movimentação (remoção, instalação, abertura e desconexão) no ambiente 3D sem permitir cliques concorrentes durante a transição.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - As peças deslocam-se suavemente entre suas posições instaladas e removidas por interpolação (`lerp`) no componente `AnimatedPart`.
  - A flag global `isAnimating` bloqueia novas ações durante a animação, contando com fallback temporizado de 500 ms para garantir destravamento.

### FR-008 - Orientações

- **Descrição:** Apresentar os objetivos da atividade e mensagens pedagógicas claras sempre que uma operação for bloqueada ou concluída.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Exibe os objetivos da Atividade 01 na interface da oficina.
  - Em caso de tentativa de ação inválida (ferramenta incorreta, energia ligada ou componente bloqueado), exibe a `failureMessage` correspondente sem alterar o estado da simulação.

### FR-009 - Validação

- **Descrição:** Verificar a validade de cada ação solicitada pelo usuário contra o motor de regras puro antes de aplicar mutações de estado.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Todas as ações passam pelas regras de pré-condição tipadas (`PreconditionRule`) e verificação de acessibilidade (`isComponentAccessible`).
  - Cada tentativa (válida ou inválida) é registrada no histórico da sessão (`ActionRecord`).

### FR-010 - Avaliação

- **Descrição:** Apresentar o relatório final da atividade na tela `evaluation` ao encerrar a simulação.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - A função `evaluateSession` verifica 3 critérios objetivos: limpeza dos 5 componentes internos (`psu`, `motherboard`, `ram`, `cpu-cooler`, `ssd`), remontagem e reconexão completas (incluindo `f-panel`) e fechamento da tampa lateral (`pc-case`) com reconexão do cabo de força (`power-cable`).
  - Exibe a pontuação/status de cada critério, o resumo de ações realizadas e a opção de reiniciar ou voltar ao menu.

### FR-011 - Inventário de Ferramentas

- **Descrição:** O sistema deve disponibilizar uma barra ou painel de inventário com as ferramentas da atividade para seleção rápida durante a manutenção.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Exibe as 4 opções implementadas: Mão Livre (`none`), Chave Phillips (`phillips-screwdriver`), Pincel Antiestático (`antistatic-brush`) e Soprador de Ar (`air-blower`).
  - Destaca visualmente a ferramenta ativa no momento.

### FR-012 - Visualização 3D

- **Descrição:** Exibir o computador e seus componentes em ambiente 3D interativo utilizando abordagem híbrida de modelos `.glb` e geometrias procedurais.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Renderiza os modelos externos (`ram_stick.glb`, `ssd.glb`, `psu.glb`, `cpu_cooler.glb`, `motherboard.glb`) combinados às geometrias procedurais (`power-cable`, `f-panel` e estrutura do gabinete).
  - Aplica destaque emissivo por instância no hover e na seleção, além de feedback visual distinto para peças sujas e limpas.

### FR-013 - Navegação 3D

- **Descrição:** Permitir rotacionar, aproximar e afastar a câmera livremente ao redor e no interior do gabinete.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Controles de órbita permitem rotacionar e aplicar zoom na cena 3D sem perder o foco no gabinete.

### FR-014 - Informações técnicas

- **Descrição:** Exibir um painel inspetor com nome, função, descrição técnica, estados atuais e dependências de bloqueio do componente selecionado.
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - Ao clicar em qualquer um dos 8 elementos interativos na cena 3D, o inspetor exibe seus metadados (`ComponentDefinition`) e estados em tempo real (`installed`, `connected`, `secured`, `cleaned`).
  - Apresenta os botões de procedimentos aplicáveis àquele componente.

### FR-015 - Componentes e Ferramentas

- **Descrição:** Conjunto consolidado de elementos interativos e ferramentas disponíveis no MVP (Atividade 01):
- **Prioridade:** Must
- **Critérios de Aceitação (AC):**
  - **Elementos Interativos (8):**
    - Cabo de Alimentação (`power-cable`).
    - Tampa Lateral do Gabinete (`pc-case`).
    - Fonte de Alimentação (`psu`).
    - Placa-Mãe (`motherboard`).
    - Conectores do Painel Frontal (`f-panel`).
    - Memória RAM (`ram`).
    - Cooler do Processador (`cpu-cooler`).
    - Unidade SSD (`ssd`).
  - **Ferramentas (4):**
    - Mão Livre (`none`).
    - Chave Phillips (`phillips-screwdriver`).
    - Pincel Antiestático (`antistatic-brush`).
    - Soprador de Ar (`air-blower`).

### FR-016 - Canal de Contato Híbrido

- **Descrição:** O sistema deve oferecer uma opção no menu com formulário de envio direto de mensagens integrado a um serviço de e-mail transacional, acompanhado de botões de ação rápida.
- **Prioridade:** Won't (Fora desta versão: funcionalidade despriorizada para manter o foco exclusivo no núcleo da simulação 3D dentro do prazo de 7 dias).
- **Critérios de Aceitação (AC):**
  - Adiado para versões posteriores ao MVP.

---

## 3. Requisitos Não Funcionais (NFR)

### NFR-001 - Desempenho e Otimização de Mídia

- **Categoria:** Desempenho
- **Descrição:** A cena 3D e a interface devem operar com fluidez, utilizando clonagem controlada de materiais por instância e carregamento assíncrono com `Suspense`.
- **Meta:** Pontuação igual ou superior a 90 em Performance no Google Lighthouse em build de produção.

### NFR-002 - Responsividade e Acessibilidade Básica

- **Categoria:** Usabilidade / Acessibilidade
- **Descrição:** A interface deve adaptar-se a telas desktop e mobile, mantendo contraste adequado e foco visível para navegação.
- **Meta:** Zero quebra de layout horizontal e pontuação mínima de 90 em Acessibilidade no Lighthouse.

### NFR-003 - Compatibilidade

- **Categoria:** Compatibilidade
- **Descrição:** Deverá funcionar em versões modernas dos principais navegadores com suporte a WebGL 2.0 (Chrome, Edge, Firefox, Brave e Safari).
- **Meta:** Execução sem erros de contexto WebGL nos navegadores alvo.

### NFR-004 - Confiabilidade e Isolamento de Domínio

- **Categoria:** Confiabilidade
- **Descrição:** Operações inválidas ou cliques rápidos durante animações não devem corromper o estado da simulação.
- **Meta:** 100% das regras de domínio isoladas em TypeScript puro (`src/core`) sem dependências de UI, somadas à trava `isAnimating` (500 ms) na store Zustand.

### NFR-005 - Carregamento de Recursos 3D

- **Categoria:** Desempenho / Carregamento
- **Descrição:** Os modelos `.glb` devem ser carregados de forma otimizada via `useGLTF` a partir de `public/models/` sem bloquear a montagem inicial da interface.
- **Meta:** Renderização imediata da estrutura base com fallback assíncrono (`Suspense`) enquanto os ativos `.glb` são carregados.

---

## 4. Regras de negócio

### BR-001 - Preparação antes da abertura

- **Regra:** A tampa lateral do gabinete (`pc-case`) só pode ser removida após a desconexão da alimentação elétrica externa (`power-cable`).
- **Condição válida:** O cabo de alimentação (`power-cable`) está desconectado (`connected: false`).
- **Condição inválida:** O usuário tenta remover a tampa lateral com o cabo de alimentação ainda conectado.
- **Consequência:** O sistema bloqueia a operação e informa que é necessário desconectar o cabo de energia antes de abrir o gabinete.

### BR-002 - Dependências de remoção

- **Regra:** Um componente só pode ser removido quando não houver outros componentes bloqueando sua retirada (`blockedBy`).
- **Condição válida:** Todos os componentes listados em `blockedBy` foram previamente removidos ou desconectados, verificados via `isComponentAccessible`.
- **Condição inválida:** Pelo menos um componente bloqueador permanece instalado ou conectado (ex.: tentar remover `motherboard` com `ram`, `cpu-cooler` ou `ssd` instalados).
- **Consequência:** O sistema bloqueia a remoção e informa quais peças precisam ser retiradas primeiro.

### BR-003 - Desconexão antes da remoção

- **Regra:** As conexões elétricas ou de sinal vinculadas a um componente devem ser desconectadas antes de sua remoção.
- **Condição válida:** Os conectores dependentes (como o `f-panel` em relação à `motherboard`) estão desconectados (`connected: false`).
- **Condição inválida:** O conector `f-panel` permanece conectado na placa-mãe.
- **Consequência:** O sistema impede a remoção da placa-mãe e orienta o usuário a desconectar o painel frontal primeiro.

### BR-004 - Compatibilidade de ferramentas

- **Regra:** Cada procedimento exige a seleção exata da ferramenta configurada em sua definição (`Procedure.requiredTool`).
- **Condição válida:** A ferramenta ativa no inventário corresponde à exigida pelo procedimento (`none`, `phillips-screwdriver`, `antistatic-brush` ou `air-blower`).
- **Condição inválida:** A ferramenta ativa é diferente da exigida para a operação.
- **Consequência:** O sistema impede a execução e informa qual ferramenta deve ser selecionada.

### BR-005 - Acessibilidade para limpeza

- **Regra:** Um componente interno só pode ser limpo quando estiver fisicamente acessível e com a ferramenta de limpeza adequada.
- **Condição válida:** O gabinete está aberto (`pc-case` removido), o componente está acessível conforme `isComponentAccessible` e a ferramenta de limpeza compatível está selecionada.
- **Condição inválida:** O gabinete está fechado, o componente está bloqueado por outra peça ou a ferramenta está incorreta.
- **Consequência:** O sistema impede a limpeza e informa a condição pendente.

### BR-006 - Compatibilidade e disponibilidade da instalação

- **Regra:** Um componente só pode ser reinstalado quando estiver removido e sua base estrutural estiver devidamente instalada.
- **Condição válida:** O componente encontra-se removido (`installed: false`) e suas pré-condições de montagem estão satisfeitas (ex.: gabinete aberto e placa-mãe instalada para peças filhas).
- **Condição inválida:** O componente já está instalado ou sua base de encaixe ainda está removida.
- **Consequência:** O sistema bloqueia a instalação e informa o pré-requisito pendente.

### BR-007 - Aprovação da montagem

- **Regra:** A atividade só recebe aprovação integral na avaliação (`evaluateSession`) quando todos os 3 critérios obrigatórios forem satisfeitos.
- **Condição válida:** Os 5 componentes internos (`psu`, `motherboard`, `ram`, `cpu-cooler`, `ssd`) foram limpos, todos os componentes e conectores (`f-panel`) foram reinstalados/reconectados, a tampa lateral (`pc-case`) foi fechada e o cabo de alimentação (`power-cable`) foi reconectado.
- **Condição inválida:** Existe qualquer peça suja, desconectada, removida ou gabinete aberto no momento do encerramento.
- **Consequência:** O relatório final aponta especificamente quais critérios falharam.

### BR-008 - Integridade da simulação

- **Regra:** Ações inválidas nunca alteram o estado atual do computador (`ComputerState`).
- **Condição válida:** Todos os predicados de `PreconditionRule` retornam verdadeiro.
- **Condição inválida:** Qualquer predicado de validação falha.
- **Consequência:** O motor retorna `ExecutionResult` com `success: false`, registra a tentativa no histórico e mantém intacto o estado das peças.

### BR-009 - Liberdade de ordem das operações

- **Regra:** O usuário pode executar as etapas na ordem que preferir, desde que respeite as pré-condições técnicas de cada peça.
- **Condição válida:** As pré-condições locais da peça alvo estão atendidas (ex.: após abrir o gabinete, o usuário pode remover RAM, Cooler, SSD ou PSU em qualquer ordem).
- **Condição inválida:** A ordem escolhida viola uma dependência física direta.
- **Consequência:** O sistema permite fluxos flexíveis sem impor uma sequência linear única.

### BR-010 - Persistência limitada ao período da sessão

- **Regra:** O estado da simulação existe apenas em memória durante a sessão ativa na store Zustand.
- **Condição válida:** A atividade está em andamento na aba atual do navegador.
- **Condição inválida:** O usuário reinicia a atividade, retorna ao menu principal ou recarrega a página.
- **Consequência:** O estado é reinicializado para a configuração padrão da Atividade 01 sem persistência em banco de dados ou `localStorage`.

---

## 5. Itens não decididos

Todos os pontos críticos de escopo para o MVP de 7 dias foram resolvidos e consolidados na implementação atual (recorte de 8 elementos interativos, 4 ferramentas, motor de regras em TypeScript puro e cena 3D híbrida). Novos itens serão abertos apenas no planejamento da versão 2.0 (diagnóstico de falhas e persistência).
