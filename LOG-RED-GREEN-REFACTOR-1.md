# LOG-RED-GREEN-REFACTOR-1 — Kaue Calixto / Buscar perfil pelo nome

> Honestidade sobre a origem: este cenário foi criado durante a Semana 8 para
> o ciclo red/green/refactor. Os cenários 1 a 3 de `docs/cenarios.feature`
> nasceram verdes junto com o código (não há red real neles). Os cenários da
> Semana 6 não foram localizados, então não são usados aqui.

## Cenário

```gherkin
Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
Quando busco pelo nome "AR"
Então vejo Carla
E não vejo Ana nem Bruno
```

## RED — o teste que ainda não passa

**Commit do teste (só teste e cenário, nada de `src/`):**

```
b63de73 test: red - buscar perfil pelo nome (falha, esperado)
```

**Saída do terminal rodando o teste:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda

 ❯ tests/perfis.test.ts (4 tests | 1 failed) 15ms
   ❯ Listagem de perfis de alunos da PDA (4)
     × Cenário 4: buscar perfil pelo nome 3ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  tests/perfis.test.ts > Listagem de perfis de alunos da PDA > Cenário 4: buscar perfil pelo nome
TypeError: buscarPorNome is not a function
 ❯ tests/perfis.test.ts:27:31
     25|
     26|   it("Cenário 4: buscar perfil pelo nome", () => {
     27|     const nomes = listarNomes(buscarPorNome(perfis, "AR"));
       |                               ^
     28|     expect(nomes).toEqual(["Carla"]);
     29|     expect(nomes).not.toContain("Ana");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  12:14:17
   Duration  216ms (transform 56%, tests 19%, import 18%, worker 6%)
```

**Por que esperávamos essa falha:** buscarPorNome ainda não existia; o teste chama uma função inexistente.

## GREEN — o menor código que faz passar

**Commit da implementação:**

```
3634d46 feat: green - buscar perfil pelo nome (teste passa)
```

**Saída do terminal com o teste passando:**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda


 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  12:14:26
   Duration  187ms (transform 48%, import 23%, tests 21%, worker 9%)
```

**O que implementei e por que é o mínimo:** Filtrar os perfis cujo nome (normalizado) contém o trecho buscado. Nada além do que o teste pede.

## REFACTOR

**Commit do refactor:**

```
8f99617 refactor: extrair contem() em buscarPorNome (testes seguem verdes)
```

**Saída do terminal (verde após o refactor):**

```
> perfis-pda@0.1.0 test
> vitest run


 RUN  v5.1.2 C:/Users/kaues/source/repos/perfis-pda


 Test Files  1 passed (1)
      Tests  4 passed (4)
   Start at  12:14:27
   Duration  179ms (transform 44%, import 24%, tests 22%, worker 9%)
```

**O que limpei:** Extraí `contem(texto, trecho)` para deixar `buscarPorNome` legível e reutilizável; os testes seguiram verdes e lint/typecheck ficaram em 0.

## Prova pela ordem dos commits

```
b63de73 test: red - buscar perfil pelo nome (falha, esperado)
3634d46 feat: green - buscar perfil pelo nome (teste passa)
8f99617 refactor: extrair contem() em buscarPorNome (testes seguem verdes)
```

O commit do teste falhando (`b63de73`) vem antes do da implementação (`3634d46`).
