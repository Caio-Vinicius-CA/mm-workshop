# Casos de uso e fluxos - Workshop M&M

## Visão geral

Este documento descreve os casos de uso do sistema **Workshop M&M** implementados no MVP. Os fluxos estão organizados por objetivo e refletem a interação entre a cena 3D (React Three Fiber), a store Zustand (`useWorkshopStore`) e o motor de regras em TypeScript puro (`src/core`).

## Atividade-001 - Limpeza preventiva

- **Descrição:** O usuário recebe um computador virtual completo (8 elementos interativos) que deve passar por uma limpeza preventiva. Durante a atividade, o usuário desconecta a alimentação elétrica, abre o gabinete, desconecta o painel frontal, remove os componentes necessários, realiza a limpeza com as ferramentas adequadas, remonta as peças, fecha o gabinete e submete a sessão para avaliação. O usuário pode escolher a ordem das operações, desde que respeite as pré-condições técnicas e bloqueios físicos (`blockedBy`).
- **Objetivo:** Desmontar o computador com segurança, limpar os 5 componentes internos alvo (`psu`, `motherboard`, `ram`, `cpu-cooler` e `ssd`) e remontar integralmente o equipamento.
- **Ator principal:** Usuário.

### Escopo da atividade

- Desconectar o cabo de alimentação (`power-cable`) para garantir segurança elétrica.
- Abrir a tampa lateral do gabinete (`pc-case`) e desconectar o `f-panel`.
- Remover, limpar, reinstalar e reconectar os componentes internos.
- Fechar o gabinete, reconectar a energia e validar o resultado na tela de avaliação.

---

## UC01 - Iniciar atividade

**Objetivo:** Permitir que o usuário inicie a atividade de limpeza preventiva a partir do menu principal.

**Pré-condições:** Usuário está na tela inicial (`menu`).

#### Fluxo principal:

1. O usuário visualiza o cartão da Atividade 01 (Limpeza Preventiva) com sua descrição e objetivos.
2. O usuário aciona o botão para iniciar a atividade.
3. A store Zustand inicializa uma nova `SimulationSession` com o estado padrão do computador (`ComputerState`) e altera a tela ativa para `workshop`.
4. O sistema renderiza o ambiente 3D híbrido (modelos `.glb` e geometrias procedurais) com todas as peças montadas e energizadas.

**Pós-condições:** Sessão iniciada na tela `workshop` e pronta para interação.

---

## UC02 - Preparar equipamento

**Objetivo:** Garantir que o computador esteja sem alimentação elétrica externa antes da abertura do gabinete.

**Pré-condições:** Atividade iniciada na tela `workshop` e cabo de alimentação (`power-cable`) conectado.

#### Fluxo principal:

1. O usuário seleciona a ferramenta Mão Livre (`none`) no inventário.
2. O usuário seleciona o Cabo de Alimentação (`power-cable`) na cena 3D.
3. O usuário executa a ação de desconectar o cabo.
4. O motor de regras valida a operação, aciona a trava `isAnimating` e atualiza o estado para `connected: false`.

#### Fluxo alternativo:

- Se o usuário tentar remover a tampa lateral (`pc-case`) com o cabo de alimentação conectado, o sistema bloqueia a ação e exibe a mensagem pedagógica exigindo a desconexão elétrica prévia.

**Pós-condições:** Cabo de alimentação desconectado e trava elétrica liberada para abertura do gabinete.

---

## UC03 - Abrir gabinete

**Objetivo:** Permitir acesso físico aos componentes internos do computador.

**Pré-condições:** Cabo de alimentação (`power-cable`) desconectado.

#### Fluxo principal:

1. O usuário seleciona a Chave Phillips (`phillips-screwdriver`) no inventário.
2. O usuário seleciona a Tampa Lateral do Gabinete (`pc-case`) na cena 3D.
3. O usuário executa a ação de remoção da tampa.
4. O motor de regras valida as pré-condições, ativa `isAnimating` e o componente `AnimatedPart` desloca a tampa para a posição removida (`installed: false`).

#### Fluxo alternativo:

- Se a ferramenta ativa não for `phillips-screwdriver`, o sistema bloqueia a operação e informa a ferramenta necessária.
- Se o `power-cable` ainda estiver conectado, a operação é bloqueada por regra de segurança.

**Pós-condições:** Gabinete aberto (`pc-case` removido) e interior acessível.

---

## UC04 - Consultar componente

**Objetivo:** Permitir que o usuário inspecione os metadados técnicos, o estado atual e os procedimentos disponíveis de qualquer peça.

**Pré-condições:** Atividade em andamento na tela `workshop`.

#### Fluxo principal:

1. O usuário passa o cursor ou clica sobre um dos 8 elementos interativos na cena 3D.
2. O `GltfModel` (ou malha procedural) aplica destaque emissivo na instância selecionada.
3. O painel inspetor exibe o nome, categoria, descrição técnica (`ComponentDefinition`), estados atuais (`installed`, `connected`, `secured`, `cleaned`) e eventuais bloqueios ativos.
4. O sistema lista os botões de procedimentos válidos para aquela peça.

**Pós-condições:** Componente selecionado na store (`selectedComponentId`) sem alterar o estado físico do computador.

---

## UC05 - Selecionar ferramenta

**Objetivo:** Permitir que o usuário alterne entre as ferramentas disponíveis para executar os procedimentos.

**Pré-condições:** Atividade iniciada e barra de inventário visível na tela `workshop`.

#### Fluxo principal:

1. O usuário visualiza as 4 opções no inventário: Mão Livre (`none`), Chave Phillips (`phillips-screwdriver`), Pincel Antiestático (`antistatic-brush`) e Soprador de Ar (`air-blower`).
2. O usuário clica na ferramenta desejada.
3. A store Zustand atualiza `selectedTool` e destaca visualmente a ferramenta ativa na interface.

#### Fluxo alternativo:

- Caso o usuário tente executar um procedimento com a ferramenta incorreta selecionada, o motor de regras impede a mutação de estado e exibe a orientação correspondente.

**Pós-condições:** Ferramenta selecionada e pronta para uso nos procedimentos.

---

## UC06 - Desconectar cabos

**Objetivo:** Permitir a desconexão dos cabos necessários antes da desmontagem estrutural (cabo de alimentação e conectores do painel frontal).

**Pré-condições:** Componente do tipo conector (`power-cable` ou `f-panel`) atualmente conectado (`connected: true`).

#### Fluxo principal:

1. O usuário seleciona a ferramenta Mão Livre (`none`).
2. O usuário seleciona o conector (`power-cable` ou, com o gabinete aberto, o `f-panel`).
3. O usuário aciona o procedimento de desconexão.
4. O motor de regras valida as pré-condições (ex.: gabinete aberto para acessar o `f-panel`).
5. O sistema reproduz a animação de desconexão e atualiza `connected: false`.

#### Fluxo alternativo:

- Se o usuário tentar desconectar o `f-panel` com a tampa lateral (`pc-case`) fechada, o sistema bloqueia a operação por inacessibilidade.

**Pós-condições:** Conector desconectado, liberando a dependência associada (como a remoção da `motherboard` após desconectar o `f-panel`).

---

## UC07 - Remover componente

**Objetivo:** Permitir a retirada de componentes internos do gabinete respeitando dependências físicas e ferramentas compatíveis.

**Pré-condições:** Gabinete aberto (`pc-case` removido), componente instalado (`installed: true`) e livre de bloqueios (`isComponentAccessible` verdadeiro).

#### Fluxo principal:

1. O usuário seleciona a ferramenta compatível (`none` para `ram`; `phillips-screwdriver` para `psu`, `motherboard`, `cpu-cooler` e `ssd`).
2. O usuário seleciona o componente desejado na cena 3D.
3. O usuário solicita a remoção no inspetor.
4. O motor de regras verifica os predicados de `PreconditionRule` (garantindo, por exemplo, que `f-panel` esteja desconectado e `ram`, `cpu-cooler` e `ssd` estejam removidos antes de retirar a `motherboard`).
5. O sistema anima a retirada via `AnimatedPart` e atualiza `installed: false`.

#### Fluxo alternativo:

- Se o `f-panel` ainda estiver conectado ou peças filhas estiverem instaladas sobre a `motherboard`, o sistema bloqueia a remoção e indica o item bloqueador.
- Se a ferramenta selecionada for incompatível, o sistema rejeita a ação e informa a ferramenta correta.

**Pós-condições:** Componente removido (`installed: false`) e registrado no histórico de ações da sessão.

---

## UC08 - Limpar componente

**Objetivo:** Permitir a limpeza preventiva dos 5 componentes internos alvo (`psu`, `motherboard`, `ram`, `cpu-cooler` e `ssd`).

**Pré-condições:** Gabinete aberto, componente fisicamente acessível (`isComponentAccessible`) e ferramenta de limpeza compatível selecionada.

#### Fluxo principal:

1. O usuário seleciona a ferramenta de limpeza adequada (`antistatic-brush` para `motherboard`, `ram` e `ssd`; `air-blower` para `psu` e `cpu-cooler`).
2. O usuário seleciona o componente na cena 3D e aciona o procedimento de limpeza.
3. O motor de regras valida a acessibilidade e a ferramenta utilizada.
4. O sistema atualiza o estado para `cleaned: true`, registra a ação e altera a aparência do material no `GltfModel` (transição de cor e rugosidade do estado sujo para limpo).

#### Fluxo alternativo:

- Se o componente estiver inacessível (gabinete fechado ou bloqueado por outra peça), o sistema bloqueia a limpeza e orienta o usuário.
- Se a ferramenta selecionada não corresponder à exigida pela peça, o sistema impede a execução e informa qual ferramenta utilizar.

**Pós-condições:** Componente marcado como limpo (`cleaned: true`) com feedback visual atualizado na cena 3D.

---

## UC09 - Instalar componente

**Objetivo:** Permitir a reinstalação dos componentes removidos e a reconexão dos cabos na ordem técnica adequada.

**Pré-condições:** Componente atualmente removido (`installed: false`) ou desconectado (`connected: false`) e suporte base devidamente instalado.

#### Fluxo principal:

1. O usuário seleciona a ferramenta exigida para fixação ou conexão (`none` para `ram`, `f-panel` e `power-cable`; `phillips-screwdriver` para `motherboard`, `cpu-cooler`, `ssd`, `psu` e `pc-case`).
2. O usuário seleciona o componente removido na cena 3D e aciona a instalação ou conexão.
3. O motor de regras valida as dependências estruturais (ex.: `motherboard` instalada antes de instalar `ram`, `cpu-cooler`, `ssd` ou reconectar `f-panel`; componentes internos instalados antes de fechar `pc-case`; `pc-case` instalado antes de reconectar `power-cable`).
4. O sistema anima o retorno da peça à posição original (`installedPosition`) e atualiza o estado para `installed: true` ou `connected: true`.

#### Fluxo alternativo:

- Se o usuário tentar instalar `ram`, `cpu-cooler` ou `ssd` enquanto a `motherboard` estiver removida, o sistema bloqueia a ação e informa a dependência.
- Se tentar reconectar o `power-cable` com o gabinete aberto, o sistema orienta a fechar a tampa lateral primeiro.

**Pós-condições:** Componente reinstalado ou reconectado em sua posição de operação.

---

## UC10 - Validar montagem

**Objetivo:** Avaliar objetivamente o estado final do computador contra os critérios da Atividade 01.

**Pré-condições:** Usuário aciona o botão de finalizar ou avaliar atividade na tela `workshop`.

#### Fluxo principal:

1. O usuário solicita o encerramento e validação da atividade.
2. O sistema executa a função pura `evaluateSession` sobre o `ComputerState` e o histórico da sessão.
3. O avaliador verifica os 3 critérios objetivos:
   - Limpeza preventiva concluída nos 5 componentes internos (`psu`, `motherboard`, `ram`, `cpu-cooler` e `ssd`).
   - Remontagem completa de todos os componentes e reconexão do `f-panel`.
   - Fechamento da tampa lateral (`pc-case`) e reconexão do cabo de alimentação (`power-cable`).
4. O sistema gera o `EvaluationReport` detalhando o status de cada critério.

#### Fluxo alternativo:

- Caso algum critério não tenha sido atendido, o relatório registra exatamente quais itens ficaram pendentes ou incorretos, permitindo que o usuário reinicie a atividade para corrigir o procedimento.

**Pós-condições:** Relatório `EvaluationReport` gerado e armazenado na sessão.

---

## UC11 - Concluir atividade

**Objetivo:** Apresentar o resultado final da avaliação ao usuário e permitir reiniciar ou retornar ao menu principal.

**Pré-condições:** Validação executada (`UC10`) com `EvaluationReport` disponível.

#### Fluxo principal:

1. A store Zustand altera a tela ativa de `workshop` para `evaluation`.
2. A interface apresenta o resultado geral, o detalhamento dos 3 critérios avaliados e o resumo das ações executadas na sessão.
3. O usuário escolhe entre reiniciar a atividade (criando uma nova sessão limpa na oficina) ou voltar à tela `menu`.

**Pós-condições:** Atividade concluída. Ao reiniciar ou retornar ao menu, o estado anterior em memória é descartado sem persistência externa.
