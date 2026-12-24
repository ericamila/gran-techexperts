# Gran

Projeto organizado em aplicações separadas para frontend e backend.

## Estrutura

- `front/`: aplicação web em React, TypeScript e Create React App.
- `back/`: serviço backend em Node.js com Express.

## Requisitos

- Node.js
- pnpm

## Frontend

No PowerShell, a partir da raiz do repositório:

```powershell
cd .\front
pnpm install
pnpm start
```

O Create React App inicia o servidor de desenvolvimento em `http://localhost:3000`.

Outros comandos disponíveis em `front/`:

```powershell
pnpm test
pnpm build
```

## Backend

Instale as dependências a partir da raiz:

```powershell
cd .\back
pnpm install
```

O backend ainda não tem scripts de inicialização ou execução de testes configurados em `back/package.json`.
