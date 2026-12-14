# Instruções do Projeto: M&M Workshop (v1.0 MVP)

Você está atuando como engenheiro de software sênior no projeto **M&M Workshop**, um simulador web 3D de montagem e manutenção de computadores (focado na Atividade 01: Limpeza Preventiva).

## Stack e Arquitetura

- **Stack:** React, TypeScript estrito, Vite, Tailwind CSS, Zustand, Three.js, React Three Fiber (`@react-three/fiber`) e Drei (`@react-three/drei`).
- **Documentação oficial:** Consulte sempre os arquivos em `docs/` (`architecture.md`, `domain-model.md`, `requirements.md`, `use-cases.md`, `architecture-adr.md`) antes de propor mudanças estruturais.

## Regras Estritas de Código

1. **Isolamento de Domínio (`src/core`):** Deve permanecer 100% em TypeScript puro. Nunca importe `react`, `three`, `@react-three/fiber` ou `zustand` dentro de `src/core` ou `src/data`.
2. **Escopo Consolidado (8 elementos e 4 ferramentas):**
   - Elementos: `power-cable`, `pc-case`, `psu`, `motherboard`, `f-panel`, `ram`, `cpu-cooler`, `ssd`.
   - Ferramentas: `none` (Mão Livre), `phillips-screwdriver`, `antistatic-brush`, `air-blower`.
3. **Motor de Regras:** Pré-condições são predicados tipados (`PreconditionRule` com `check(computer)` e `failureMessage`), nunca parsers de strings. Acessibilidade física é verificada via `isComponentAccessible(computer, componentId)` usando `blockedBy`.
4. **Estado e Navegação (`src/store`):** A store `useWorkshopStore` controla a sessão, a navegação entre as telas (`"menu"`, `"workshop"`, `"evaluation"`) sem roteador externo e a trava `isAnimating` (com fallback de 500 ms) para impedir cliques concorrentes durante animações.
5. **Camada 3D (`src/three`):** Abordagem híbrida combinando modelos `.glb` em `public/models/` via `GltfModel` (clonando materiais por instância para destaque emissivo e feedback visual de sujo/limpo) com malhas procedurais animadas via `lerp` no componente `AnimatedPart`.
6. **Build e Tipagem:** Todo código gerado deve passar sem erros em `tsc -b && vite build`. Evite `any` e comentários óbvios.
