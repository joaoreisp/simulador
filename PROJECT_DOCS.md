# Relatório Técnico do Projeto: StudenIQ

**Versão:** 1.0.0  
**Status:** Produção  
**Tema:** Planejamento Financeiro Estudantil (Eixo Itabuna-Ilhéus)

---

## 1. Introdução e Justificativa

O ingresso no ensino superior traz desafios que vão além da sala de aula, sendo o planejamento financeiro um dos principais obstáculos para a permanência estudantil. Na região Sul da Bahia, especificamente no eixo **Itabuna-Ilhéus**, a dinâmica de deslocamento entre cidades e a variabilidade de custos (moradia, transporte intermunicipal e alimentação) torna esse planejamento complexo.

O **StudenIQ** é uma Aplicação Web (Single Page Application) desenvolvida para solucionar esse problema. Ele atua como um simulador inteligente que permite aos estudantes da UESC, UFSB e UNEX estimar seus gastos mensais com precisão, considerando variáveis locais específicas como tarifas de ônibus municipais/intermunicipais e subsídios de alimentação (Restaurante Universitário).

---

## 2. Tecnologias Utilizadas

O projeto foi construído sobre uma arquitetura moderna, focada em performance e manutenibilidade, utilizando o conceito de "Client-Side Rendering" (CSR).

*   **Linguagem Principal:** TypeScript (superset do JavaScript que adiciona tipagem estática, garantindo maior robustez e menos erros em tempo de execução).
*   **Framework de UI:** React 19 (Biblioteca para construção de interfaces reativas baseadas em componentes).
*   **Estilização:** Tailwind CSS (Framework *utility-first* para design responsivo e ágil).
*   **Roteamento:** React Router DOM (Gerenciamento de rotas no navegador).
*   **Ícones:** Lucide React (Biblioteca de ícones vetoriais leves).
*   **Ferramentas de Diagramação:** Mermaid.js (Utilizado para documentação viva de diagramas de classe e fluxo).

---

## 3. Arquitetura da Solução

### 3.1. Estrutura de Arquivos
A organização do projeto segue o padrão modular, separando responsabilidades de dados, lógica e apresentação.

| Diretório/Arquivo | Descrição |
| :--- | :--- |
| `data.ts` | **Camada de Dados Estática.** Contém as constantes do sistema, preços de tarifas, listas de cursos e textos informativos. Funciona como um banco de dados local. |
| `components/Calculator.tsx` | **Motor de Regras.** Contém a lógica matemática que processa os inputs do usuário e aplica as regras de negócio regionais. |
| `components/Sidebar.tsx` | **Navegação.** Gerencia a exibição das universidades e detalhes dos cursos. |
| `pages/Simulator.tsx` | **Controller.** Orquestra a interação entre o usuário e a calculadora. |

---

## 4. Regras de Negócio e Algoritmos

O diferencial do StudenIQ é a sua lógica adaptada à realidade local. Abaixo estão detalhados os algoritmos de cálculo.

### 4.1. Cálculo de Transporte
O sistema identifica automaticamente o custo baseado na topologia da região:

1.  **Cenário Urbano (Itabuna):**
    *   *Fórmula:* `Tarifa Municipal (R$ 3,70) × 2 viagens × 22 dias`.
    *   *Aplicação:* Estudantes da UNEX ou moradores de Itabuna que estudam na cidade.
2.  **Cenário Intermunicipal (Itabuna ↔ Salobrinho):**
    *   *Fórmula:* `Tarifa Especial Estudante (R$ 3,40) × 2 viagens × 22 dias`.
    *   *Aplicação:* Estudantes da UESC/UFSB que residem em Itabuna.
3.  **Cenário de Isenção (Salobrinho):**
    *   *Custo:* R$ 0,00.
    *   *Aplicação:* Estudantes que residem no bairro Salobrinho (ao lado das universidades federais/estaduais).

### 4.2. Cálculo de Alimentação
O sistema oferece dois modos de operação baseados na disponibilidade do Restaurante Universitário (R.U.):

*   **Modo R.U. (Subsidiado):** Disponível apenas para UESC e UFSB.
    *   O usuário seleciona quais refeições fará (Café, Almoço, Jantar).
    *   *Custo:* `(Qtd Refeições × R$ 1,00) × 22 dias` + Gastos Extras informados.
*   **Modo Mercado:**
    *   Utilizado para UNEX ou preferência do usuário. Considera integralmente o valor inputado pelo estudante para compras de mercado.

### 4.3. Feedback Visual (Gamificação)
O sistema avalia o total mensal e retorna um feedback visual (Semáforo Financeiro):
*   **Verde (Excelente):** Gastos ≤ R$ 1.000,00.
*   **Verde Claro (Equilibrado):** Gastos ≤ R$ 1.800,00.
*   **Amarelo (Moderado):** Gastos ≤ R$ 2.800,00.
*   **Vermelho (Alto):** Gastos > R$ 2.800,00 (O sistema gera dicas automáticas de economia, ex: "Considere morar no Salobrinho").

---

## 5. Modelagem do Sistema (Diagramas UML)

### 5.1. Diagrama de Classes de Domínio
Representa as entidades do mundo real mapeadas no sistema e como elas interagem para compor o resultado final.

```mermaid
classDiagram
    %% --- ENTIDADES DE DADOS ---
    class Universidade {
        +String nome
        +String tipo
        +Boolean temRU
        +Curso[] cursos
    }

    class Cidade {
        +String nome
        +Double tarifaUrbana
        +String empresaOnibus
    }

    class Bairro {
        +String nome
        +Boolean isSalobrinho
        +Cidade cidadePertencente
    }
    
    class TransporteMetrics {
        +Double valorPassagem
        +String detalhesRota
        +calcular(origem, destino)
    }

    %% --- O USUÁRIO (Input) ---
    class Estudante {
        +Universidade faculdade
        +Cidade cidadeResidencia
        +Bairro bairroResidencia
        +Double rendaAluguel
        +Double gastosExtras
        +ConfiguracaoAlimentacao configAli
    }

    %% --- LÓGICA DO SISTEMA ---
    class Calculadora {
        +calcularTransporte(Estudante): Double
        +calcularAlimentacao(Estudante): Double
        +calcularTotal(Estudante): Resultado
    }

    class Resultado {
        +Double totalMensal
        +String status (Verde/Amarelo/Vermelho)
        +String sugestaoEconomia
    }

    %% --- RELACIONAMENTOS ---
    Cidade "1" *-- "*" Bairro : Possui
    
    Estudante --> Universidade : Estuda em
    Estudante --> Cidade : Mora em
    Estudante --> Bairro : Reside no

    Calculadora ..> Estudante : Lê dados
    Calculadora ..> TransporteMetrics : Consulta tarifas
    Calculadora ..> Universidade : Valida regras de RU
    
    Calculadora --> Resultado : Gera
```

### 5.2. Diagrama de Casos de Uso
Ilustra as funcionalidades disponíveis para o usuário final (Ator: Estudante).

```mermaid
usecaseDiagram
    actor "Estudante" as Est

    package "Sistema StudenIQ" {
        usecase "Consultar Universidades e Cursos" as UC1
        usecase "Visualizar Detalhes do Curso" as UC2
        
        usecase "Realizar Simulação Financeira" as UC3
        
        usecase "Selecionar Localização\n(Cidade/Bairro)" as UC4
        usecase "Inserir Custos Fixos\n(Aluguel/Materiais)" as UC5
        usecase "Configurar Alimentação\n(RU vs Mercado)" as UC6
        
        usecase "Visualizar Relatório de Custos" as UC7
        usecase "Receber Dica de Economia\n(Mudança de Bairro)" as UC8
    }

    %% Interações
    Est --> UC1
    Est --> UC3

    %% Detalhes
    UC1 <.. UC2 : <<extend>>
    
    %% Fluxo de Simulação
    UC3 ..> UC4 : <<include>>
    UC3 ..> UC5 : <<include>>
    UC3 ..> UC6 : <<include>>
    
    %% Saída
    UC3 --> UC7
    
    %% Inteligência do Sistema
    UC8 ..> UC7 : <<extend>>
    note right of UC8 : Disparado se o custo de transporte\nfor alto em Ilhéus
```

---

## 6. Conclusão

O projeto **StudenIQ** cumpre seu objetivo de fornecer transparência financeira para estudantes universitários. Através de uma interface intuitiva e regras de negócio sólidas baseadas em dados reais da região de Itabuna e Ilhéus, a aplicação não apenas calcula valores, mas educa o usuário sobre possíveis economias (como a escolha estratégica do bairro Salobrinho).

A arquitetura escolhida (React + TypeScript) garante que o sistema seja escalável, permitindo a futura inclusão de novas cidades, repúblicas ou funcionalidades de integração com sistemas de imobiliárias locais.
