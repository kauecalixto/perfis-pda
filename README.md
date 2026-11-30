# perfis-pda

[![CI](https://github.com/kauecalixto/perfis-pda/actions/workflows/ci.yml/badge.svg)](https://github.com/kauecalixto/perfis-pda/actions/workflows/ci.yml)

Listagem de perfis de alunos da PDA, com filtro por tecnologia.

> **Origem do projeto:** este repositório foi criado durante a Semana 8 (verificadores), no lugar do projeto original da Semana 2, que não foi localizado. O histórico começa nessa data, de propósito. Detalhes em `docs/ENTREGA-SEMANA-8.md`.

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

## Continuous Integration

Quatro verificadores protegem a branch `main`:

| Verificador | Comando | O que checa |
|---|---|---|
| Lint | `npm run lint` | ESLint + typescript-eslint em `src` e `tests` |
| Type check | `npm run typecheck` | `tsc --noEmit`, tipagem estrita |
| Build | `npm run build` | compilação real para `dist/` |
| Test | `npm test` | Vitest: um teste por cenário de `docs/cenarios.feature` |

**Rodar localmente:** `npm ci` e depois os quatro comandos acima. Todos saem com
código diferente de zero quando falham.

**GitHub Actions:** o workflow `.github/workflows/ci.yml` roda em todo `push` e
em todo `pull_request` para `main`, com `npm ci` (lockfile), Node 24 e permissão
mínima (`contents: read`), sem secrets. Cada verificador é um job, e Build e Test
só rodam depois de Lint e Type check passarem.

**Proteção da branch:** o ruleset `proteger-main` (repositório público, plano
gratuito) exige PR para entrar na `main` e exige que `Lint`, `Type check`,
`Build` e `Test` estejam verdes. Push direto na `main` é recusado, e um PR com
verificador reprovado fica com o merge bloqueado.

**Onde ver os resultados:** aba [Actions](https://github.com/kauecalixto/perfis-pda/actions)
e a lista de checks de cada PR. Em Settings → Rules → Rulesets fica a proteção.
