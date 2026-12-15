# Sistema de Gestão para Oficina Mecânica

Sistema web full-stack para gestão operacional, orçamentos, ordens de serviço e controle financeiro de oficina mecânica, projetado sob a arquitetura de **Monólito Modular** com suporte nativo a múltiplas unidades (matriz e filiais).

<img width="300" height="300" alt="image" src="https://github.com/user-attachments/assets/43ad469b-e904-406d-95a0-02fc7b871fa9" />

## Arquitetura e Stack Tecnológica

* **Arquitetura:** Monólito Modular orientando a domínios (*Domain-Driven Design*), com fronteiras explícitas entre módulos (`clientes`, `veiculos`, `ordens-servico`, `financeiro`, `dashboard`).
* **Backend:** Node.js, NestJS, TypeScript, Prisma ORM e `class-validator`.
* **Banco de Dados:** PostgreSQL 16 (containerizado via Docker).
* **Frontend (em construção):** Angular, TypeScript e Tailwind CSS.

## Estrutura de Módulos (Backend)

```text
backend/src/
├── database/               # Conexão global com PostgreSQL via Prisma
└── modules/
    ├── clientes/           # [Concluído] Cadastro e consulta de clientes e histórico
    ├── veiculos/           # [Em andamento] Cadastro de veículos e busca por placa
    ├── ordens-servico/     # [Planejado] Orçamentos, execução e itens de serviço/peças
    ├── financeiro/         # [Planejado] Recebimentos, pagamentos e fluxo de caixa
    └── dashboard/          # [Planejado] Indicadores operacionais e financeiros
