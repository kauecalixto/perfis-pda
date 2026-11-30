# LOG-RED-GREEN-REFACTOR-3 — Kaue Calixto / Contar perfis por tecnologia

> Honestidade sobre a origem: este cenário foi criado durante a Semana 8 para
> o ciclo red/green/refactor. Os cenários 1 a 3 de `docs/cenarios.feature`
> nasceram verdes junto com o código (não há red real neles). Os cenários da
> Semana 6 não foram localizados, então não são usados aqui.

## Cenário

```gherkin
Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
Quando peço a contagem de perfis por tecnologia
Então Python tem 2, React tem 2 e TypeScript tem 1
```

## RED — o teste que ainda não passa

**Commit do teste (só teste e cenário, nada de `src/`):**

```
0ee2adf test: red - contar perfis por tecnologia (falha, esperado)
```

**Saída do terminal rodando o teste:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda

 ❯ tests/perfis.test.ts (6 tests | 1 failed) 13ms
   ❯ Listagem de perfis de alunos da PDA (6)
     × Cenário 6: contar perfis por tecnologia 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/perfis.test.ts > Listagem de perfis de alunos da PDA > Cenário 6: contar perfis por tecnologia
TypeError: contarPorTecnologia is not a function
 ❯ tests/perfis.test.ts:47:12
     45|
     46|   it("Cenário 6: contar perfis por tecnologia", () => {
     47|     expect(contarPorTecnologia(perfis)).toEqual({ python: 2, react: 2,…
       |            ^
     48|   });
     49| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 5 passed (6)
   Start at  12:15:06
   Duration  189ms (transform 47%, tests 23%, import 22%, worker 8%)
```

**Por que esperávamos essa falha:** contarPorTecnologia ainda não existia.

## GREEN — o menor código que faz passar

**Commit da implementação:**

```
fe17202 feat: green - contar perfis por tecnologia (teste passa)
```

**Saída do terminal com o teste passando:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda


 Test Files  1 passed (1)
      Tests  6 passed (6)
   Start at  12:15:08
   Duration  180ms (transform 45%, import 23%, tests 23%, worker 9%)
```

**O que implementei e por que é o mínimo:** Percorrer os perfis e somar 1 por tecnologia distinta (normalizada) de cada perfil.

## REFACTOR

Não houve refactor neste ciclo: o código do green já estava no menor formato legível. Registrado de propósito, em vez de inventar uma limpeza.

## Prova pela ordem dos commits

```
0ee2adf test: red - contar perfis por tecnologia (falha, esperado)
fe17202 feat: green - contar perfis por tecnologia (teste passa)
```

O commit do teste falhando (`0ee2adf`) vem antes do da implementação (`fe17202`).
