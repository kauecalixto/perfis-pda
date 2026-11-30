# LOG-RED-GREEN-REFACTOR-2 — Kaue Calixto / Filtrar perfis que dominam todas as tecnologias pedidas

> Honestidade sobre a origem: este cenário foi criado durante a Semana 8 para
> o ciclo red/green/refactor. Os cenários 1 a 3 de `docs/cenarios.feature`
> nasceram verdes junto com o código (não há red real neles). Os cenários da
> Semana 6 não foram localizados, então não são usados aqui.

## Cenário

```gherkin
Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
Quando filtro por "python" e "react" ao mesmo tempo
Então vejo apenas Carla
E não vejo Bruno, que só tem Python
```

## RED — o teste que ainda não passa

**Commit do teste (só teste e cenário, nada de `src/`):**

```
57f3eba test: red - filtrar perfis que dominam todas as tecnologias pedidas (falha, esperado)
```

**Saída do terminal rodando o teste:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda

 ❯ tests/perfis.test.ts (5 tests | 1 failed) 13ms
   ❯ Listagem de perfis de alunos da PDA (5)
     × Cenário 5: filtrar perfis que dominam todas as tecnologias pedidas 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/perfis.test.ts > Listagem de perfis de alunos da PDA > Cenário 5: filtrar perfis que dominam todas as tecnologias pedidas
TypeError: filtrarPorTodasTecnologias is not a function
 ❯ tests/perfis.test.ts:34:31
     32|
     33|   it("Cenário 5: filtrar perfis que dominam todas as tecnologias pedid…
     34|     const nomes = listarNomes(filtrarPorTodasTecnologias(perfis, ["pyt…
       |                               ^
     35|     expect(nomes).toEqual(["Carla"]);
     36|     expect(nomes).not.toContain("Bruno");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 4 passed (5)
   Start at  12:14:42
   Duration  186ms (transform 44%, tests 24%, import 23%, worker 8%)
```

**Por que esperávamos essa falha:** filtrarPorTodasTecnologias ainda não existia.

## GREEN — o menor código que faz passar

**Commit da implementação:**

```
c71e376 feat: green - filtrar perfis que dominam todas as tecnologias pedidas (teste passa)
```

**Saída do terminal com o teste passando:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda


 Test Files  1 passed (1)
      Tests  5 passed (5)
   Start at  12:14:44
   Duration  177ms (transform 44%, import 23%, tests 23%, worker 8%)
```

**O que implementei e por que é o mínimo:** Para cada perfil, exigir que todas as tecnologias pedidas (normalizadas) estejam entre as dele.

## REFACTOR

Não houve refactor neste ciclo: o código do green já estava no menor formato legível. Registrado de propósito, em vez de inventar uma limpeza.

## Prova pela ordem dos commits

```
57f3eba test: red - filtrar perfis que dominam todas as tecnologias (falha, esperado)
c71e376 feat: green - filtrar perfis que dominam todas as tecnologias (teste passa)
```

O commit do teste falhando (`57f3eba`) vem antes do da implementação (`c71e376`).
