# Arquitetura e Estrutura do Projeto - Workshop M&M

## Nome | Versão

M&M Workshop 1.0 (MVP)

## 1. Contexto e Estilo Arquitetural

- **Estilo:** Arquitetura Modular em Camadas (Front-end SPA)
- **Justificativa:** Aplicação front-end autônoma executada integralmente no navegador, com separação estrita entre regras de domínio puro, catálogos de dados, gerenciamento de estado/navegação, cena 3D e interface de usuário. Não possui autenticação, painel administrativo ou persistência em banco de dados no MVP (conforme definido no `product-brief.md`).
- **Stack Tecnológica:**
  - **Front-end:** React + TypeScript + Vite
  - **Estilização e UI:** Tailwind CSS + Lucide-React
  - **Renderização e Integração 3D:** Three.js + React Three Fiber (`@react-three/fiber`)
  - **Utilitários 3D:** Drei (`@react-three/drei`, incluindo `useGLTF` e `OrbitControls`)
  - **Modelagem 3D:** Blender (exportação padronizada em `.glb`) + geometrias procedurais em R3F
  - **Animações 3D:** Interpolação linear (`lerp`) frame a frame via `useFrame` no componente `AnimatedPart`
  - **Estado e Navegação:** Zustand (`useWorkshopStore`, controlando sessão, trava `isAnimating` e alternância entre as telas `"menu"`, `"workshop"` e `"evaluation"`)
  - **Hospedagem e CI/CD:** Vercel (build estático via Vite)

## 2. Diagrama de Contexto e Contêineres (C4 Simplificado)

```mermaid
flowchart TD
    User["Estudante / Professor<br/>(Navegador WebGL 2.0)"]

    subgraph SPA["M&M Workshop SPA (React + TypeScript + Vite)"]
        UI["Camada de Apresentação<br/>(src/features: Menu, Workshop, Evaluation, Inspector, Toolbar)"]
        Store["Orquestração e Estado<br/>(src/store: useWorkshopStore, tela ativa, isAnimating 500ms)"]
        Core["Domínio Puro e Regras<br/>(src/core: ComputerState, PreconditionRule, isComponentAccessible, evaluateSession)"]
        Data["Catálogo Estático<br/>(src/data: 8 componentes, 4 ferramentas, procedimentos da Atividade 01)"]
        Three["Camada 3D Híbrida<br/>(src/three: WorkshopCanvas, GltfModel, AnimatedPart, malhas procedurais)"]
    end

    Assets["Ativos Estáticos 3D<br/>(public/models/*.glb)"]

    User -->|Interage via UI e Cena 3D| UI
    User -->|Seleciona e rotaciona peças| Three
    UI -->|Dispara ações e troca ferramentas| Store
    Three -->|Dispara seleção de peças| Store
    Store -->|Valida e executa procedimentos| Core
    Core -->|Consulta definições e regras| Data
    Store -->|Sincroniza estado e animação| Three
    Three -->|Carrega modelos via useGLTF| Assets
```

## 3. Componentes e Responsabilidades

- **`src/core` (Domínio Puro e Motor de Regras):**
  - Implementado em TypeScript puro, sem qualquer dependência de React, Three.js ou Zustand.
  - Define os contratos centrais (`ComponentDefinition`, `ComponentState`, `ComponentInstance`, `ComputerState`, `Tool`, `Procedure`, `PreconditionRule`, `SimulationSession`, `ActionRecord`, `ExecutionResult`, `EvaluationCriterion` e `EvaluationReport`).
  - Executa validação por meio de predicados tipados (`check(computer)` com `failureMessage` pedagógica), calcula acessibilidade física via seletor `isComponentAccessible(computer, componentId)` (verificando `blockedBy`) e gera o diagnóstico final da atividade via `evaluateSession`.

- **`src/data` (Catálogo de Dados da Atividade):**
  - Define os 8 elementos interativos da Atividade 01 (`power-cable`, `pc-case`, `psu`, `motherboard`, `f-panel`, `ram`, `cpu-cooler`, `ssd`), o estado inicial montado/energizado, as 4 ferramentas (`none`, `phillips-screwdriver`, `antistatic-brush`, `air-blower`) e o conjunto de procedimentos com suas pré-condições.

- **`src/store` (Gerenciamento de Estado e Navegação):**
  - Centraliza a `SimulationSession`, a ferramenta selecionada (`selectedTool`), o componente inspecionado (`selectedComponentId`), o feedback da última ação e a navegação entre as 3 telas (`"menu"`, `"workshop"` e `"evaluation"`), dispensando bibliotecas externas de rotas.
  - Controla a sincronização entre domínio e cena 3D por meio da flag `isAnimating`, aplicando um fallback temporizado de 500 ms para impedir cliques concorrentes durante transições visuais.

- **`src/three` (Camada de Visualização 3D Híbrida):**
  - Integra modelos externos `.glb` (`ram_stick.glb`, `ssd.glb`, `psu.glb`, `cpu_cooler.glb`, `motherboard.glb`) carregados via `GltfModel` com geometrias procedurais em React Three Fiber (`power-cable`, `f-panel` e estrutura provisória do gabinete).
  - Anima deslocamentos de montagem e desmontagem por interpolação (`lerp`) no componente `AnimatedPart`.
  - Clona materiais por instância dentro de `GltfModel` para aplicar destaque emissivo (hover/seleção) e transição visual de cor/rugosidade entre os estados sujo e limpo sem afetar outras peças.

- **`src/features` (Interface de Usuário e Telas):**
  - Organiza as interfaces da tela inicial (`menu`), da bancada interativa (`workshop`, contendo viewport 3D, inventário de 4 ferramentas, inspetor de componente e feedback de mensagens) e da tela de resultado (`evaluation`).

## 4. Estrutura de Diretórios do Repositório

```text
mm-workshop/
│
├── docs/
│   ├── product-brief.md
│   ├── requirements.md
│   ├── use-cases.md
│   ├── domain-model.md
│   ├── architecture.md
│   └── architecture-adr.md
│
├── public/
│   └── models/
│       ├── cpu_cooler.glb
│       ├── motherboard.glb
│       ├── psu.glb
│       ├── ram_stick.glb
│       └── ssd.glb
│
├── src/
│   ├── core/               # Entidades, predicados de regras, acessibilidade e avaliação pura
│   ├── data/               # Catálogo dos 8 componentes, 4 ferramentas e procedimentos da Atividade 01
│   ├── store/              # useWorkshopStore (estado da sessão, navegação de telas e trava isAnimating)
│   ├── three/              # WorkshopCanvas, GltfModel, AnimatedPart e componentes 3D híbridos
│   ├── features/           # Telas (Menu, Workshop, Evaluation), inspetor e barra de ferramentas
│   ├── App.tsx             # Orquestração das 3 telas a partir da store Zustand
│   └── main.tsx            # Ponto de entrada da aplicação React
│
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 5. Implantação e Variáveis de Ambiente

- **Pipeline de Build e Deploy:**
  - O projeto é compilado como uma aplicação estática (`npm run build` gerando o diretório `dist/` via Vite) e implantado continuamente na **Vercel** a partir do repositório Git.
  - Os modelos `.glb` em `public/models/` são servidos diretamente como ativos estáticos pela CDN da plataforma.
- **Variáveis de Ambiente:**
  - O MVP não exige variáveis de ambiente obrigatórias (`VITE_*`), chaves de API ou strings de conexão, pois opera sem backend, autenticação ou persistência externa.
