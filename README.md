# perfis-pda

Listagem de perfis de alunos da PDA, com filtro por tecnologia.

## O problema, em palavras simples

Quem procura um aluno da PDA para uma vaga ou um projeto hoje precisa abrir
perfil por perfil para saber quem trabalha com determinada tecnologia. Este
projeto mostra a lista de alunos e deixa filtrar por tecnologia, para encontrar
a pessoa certa em segundos em vez de minutos.

## Como rodar

```bash
npm install
npm start            # lista todos
npm start Python     # filtra por tecnologia
npm run build
npm test
```

## Cenários de comportamento

Os 3 cenários (Gherkin, em português) estão em `docs/cenarios.feature`. Cada um
tem um teste automatizado com o mesmo nome em `tests/perfis.test.ts`.
