# CLAUDE.md — perfis-pda

## Projeto
Listagem de perfis de alunos da PDA, com filtro por tecnologia. Domínio 1 do catálogo da Semana 2.

## Problema
Encontrar o aluno certo para uma vaga hoje exige abrir perfil por perfil. O projeto lista os alunos e filtra por tecnologia.

## Stack
TypeScript, Node.js 22 ou superior, Vitest para testes, tsx para executar. Gerenciador: npm (com `package-lock.json`).

## Comandos
- `npm start [tecnologia]`: lista os alunos.
- `npm run build`: compila para `dist/`.
- `npm test`: roda os testes (um por cenário BDD).

## Regras
- Os cenários BDD ficam em `docs/cenarios.feature`; cada um tem um teste de mesmo nome em `tests/`.
- Não desabilitar nem apagar testes para obter sucesso.
- Sem segredos no repositório; nada de `.env` versionado.
- Código novo em `src/`, testes em `tests/`.
