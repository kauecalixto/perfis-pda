# Teste que não prova nada — encontrado e corrigido

## O que encontrei

Os testes dos cenários 1 a 6 chamam `listarNomes`, que deve devolver os nomes
em **ordem alfabética**. Mas todos usam a lista `perfis` já em ordem
(Ana, Bruno, Carla). Então nenhum teste provava que a ordenação existe.

## Como provei (mutação manual)

Removi o `.sort(...)` de `listarNomes` em `src/perfis.ts` e rodei `npm test`:

```
$ npm test   # com o .sort() removido
 Test Files  1 passed (1)
      Tests  6 passed (6)
```

Quebrei uma regra do código (ordenar) e a suíte inteira seguiu verde: o sinal
era falso.

## Antes e depois

| | Antes | Depois |
|---|---|---|
| Teste | só entradas já ordenadas | Cenário 7, com entrada `Carla, Ana, Bruno` |
| Código sem `.sort()` | 6 de 6 passam (nada percebe) | 1 falha, 6 passam: o Cenário 7 pega a mutação |
| Código real | 6 de 6 passam | 7 de 7 passam |

Saída com a mutação aplicada e o Cenário 7 presente:

```
 × Cenário 7: nomes listados em ordem alfabética, mesmo com a entrada fora de ordem
 Tests  1 failed | 6 passed (7)
```

Código real restaurado: `Tests  7 passed (7)`.

Commit da correção: `8914c80 test: corrigir teste que nao provava a ordenacao (cenario 7)`.
