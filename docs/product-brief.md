# Product Brief - Workshop M&M

## Nome | Versão

M&M Workshop 1.0 (MVP)

## 1. Visão

Um simulador web interativo em 3D para operações de montagem, desmontagem, limpeza preventiva e remontagem de computadores, apoiado por inspeção técnica de componentes e validação pedagógica de procedimentos.

## 2. Público-alvo e Necessidades

- **Estudantes do curso de Montagem e Manutenção de Computadores:** Buscam especialização prática na área e precisam treinar procedimentos técnicos dentro e fora da sala de aula, sem risco de danificar equipamentos físicos.
- **Professores e instrutores:** Precisam de uma ferramenta visual e interativa para demonstrar dependências técnicas de hardware e complementar as aulas práticas em laboratório.

## 3. Proposta de Valor

O M&M Workshop oferece um ambiente virtual acessível diretamente pelo navegador, permitindo que estudantes pratiquem procedimentos de manutenção a qualquer momento, com liberdade na ordem de execução desde que respeitadas as pré-condições técnicas e de segurança elétrica.

## 4. Plataformas

- Web (Responsivo: Desktop e Mobile).

## 5. Escopo do MVP (Versão 1.0)

- **Atividade 01 (Limpeza Preventiva):** Fluxo completo de simulação semi-guiada contemplando desligamento e desconexão elétrica, abertura do gabinete, desmontagem respeitando bloqueios físicos, limpeza com ferramentas adequadas, remontagem, reconexão e fechamento do gabinete.
- **Conjunto de Hardware e Ferramentas:** Ambiente 3D híbrido com 8 elementos interativos (cabo de alimentação, tampa lateral do gabinete, fonte de alimentação, placa-mãe, conectores F-Panel, memória RAM, cooler do processador e SSD) e 4 opções de ferramentas (Mão Livre, Chave Phillips, Pincel Antiestático e Soprador de Ar).
- **Inspeção Técnica de Componentes:** Painel lateral que exibe nome, função, estado atual (instalado, conectado, limpo) e orientações técnicas ao selecionar qualquer peça na cena 3D.
- **Avaliação Final Objetiva:** Relatório automatizado ao encerrar a atividade, validando a limpeza dos componentes internos, a remontagem completa com conexões e o fechamento seguro do gabinete.

## 6. Fora do Escopo (Nesta Versão)

- **Fase Problema (Diagnóstico):** Simulação de defeitos, testes de bancada e identificação de componentes danificados.
- **Efeitos Destrutivos ("Fire"):** Simulação visual de curto-circuito, superaquecimento, fogo ou explosão por erro operacional.
- **Catálogo de Múltiplos Modelos:** Variações de marcas, gerações ou formatos diferentes para um mesmo componente.
- **Persistência de Dados:** Autenticação de usuários e salvamento de histórico ou progresso entre sessões.

## 7. Métricas de Sucesso

- **Usabilidade e Confiabilidade:** Execução completa do fluxo da Atividade 01 no navegador sem bloqueios indevidos ou corrupção do estado da simulação por ações inválidas.
- **Performance:** Obter pontuação igual ou superior a 90 na categoria Performance do Google Lighthouse em ambiente de produção.
