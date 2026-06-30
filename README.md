# 📄 Doc Flow

## Sobre o projeto

O **Doc Flow** é uma plataforma web de gerenciamento de documentos desenvolvida como projeto acadêmico do curso de Análise e Desenvolvimento de Sistemas.

A proposta do sistema é auxiliar empresas na organização, armazenamento e controle de documentos importantes, reduzindo perdas de arquivos e facilitando o gerenciamento de prazos, equipes e permissões de acesso.

A ideia do projeto surgiu a partir da experiência de um profissional da área do Direito, que identificou a necessidade de uma plataforma mais organizada para o gerenciamento documental em empresas.

---

# Objetivos

O Doc Flow busca oferecer uma plataforma moderna para:

- Gerenciar documentos empresariais;
- Organizar documentos por categorias;
- Controlar vencimentos;
- Facilitar a localização de arquivos;
- Gerenciar equipes e permissões;
- Centralizar informações em um único ambiente;
- Aumentar a produtividade das empresas.

---

# Funcionalidades

Atualmente o sistema possui ou está em desenvolvimento:

- Dashboard com indicadores
- Upload de documentos
- Organização por categorias
- Histórico de atividades
- Sistema de notificações
- Pesquisa de documentos
- Controle de permissões
- Gestão de usuários
- Workspaces (múltiplas empresas)
- Dashboard por empresa
- Convites por link e e-mail
- FAQ integrada
- Onboarding para novos usuários
- Modo escuro
- Exclusão de documentos
- Estados vazios para novos usuários

---

# Tecnologias utilizadas

## Front-end

- HTML
- CSS
- JavaScript
- React
- Vite

## Back-end

- Node.js
- Express.js

## Banco de Dados (planejado)

- MySQL
- Futuramente Supabase/PostgreSQL

## Ferramentas

- Figma
- VS Code
- Git
- GitHub

---

# Arquitetura do projeto

```
Usuário
    │
    ▼
React + Vite (Front-end)
    │
    ▼
Node.js + Express (API)
    │
    ▼
Banco de Dados MySQL
```

A arquitetura foi dividida em Front-end, Back-end e Banco de Dados para facilitar a manutenção, escalabilidade e organização do projeto.

---

# Estrutura do projeto

```
Doc Flow

├── front/
│   ├── src/
│   ├── components/
│   ├── pages/
│   ├── assets/
│   └── services/
│
├── back/
│   ├── src/
│   ├── routes/
│   ├── controllers/
│   ├── data/
│   ├── app.js
│   └── server.js
│
└── README.md
```

---

# Motivo das escolhas técnicas

### React

Escolhido por permitir a criação de interfaces modernas utilizando componentes reutilizáveis.

### Vite

Utilizado por oferecer inicialização rápida do projeto e melhor desempenho durante o desenvolvimento.

### Node.js

Escolhido para desenvolver o servidor da aplicação utilizando JavaScript tanto no front-end quanto no back-end.

### Express.js

Framework responsável pela criação das rotas da API e organização do servidor.

### MySQL

Banco de dados relacional escolhido para armazenar informações dos usuários, empresas e documentos.

### Git e GitHub

Utilizados para controle de versão e hospedagem do código-fonte.

### Figma

Utilizado para criação e prototipação da interface do sistema.

---

# Status do projeto

🚧 Em desenvolvimento

Nesta primeira versão o foco está na construção da interface, organização da arquitetura do sistema e implementação das principais funcionalidades.

---

# Melhorias futuras

- Integração com banco de dados real
- Sistema completo de autenticação
- Upload em nuvem
- Compartilhamento de documentos
- Inteligência Artificial para organização documental
- Aplicativo mobile
- Relatórios automáticos
- Assinatura digital
- Integração com armazenamento em nuvem
- Dashboard avançado
- Auditoria de documentos

---

# Desenvolvedor

**João Pedro Gonzaga de Jesus**

Projeto desenvolvido para fins acadêmicos no curso de Análise e Desenvolvimento de Sistemas.
