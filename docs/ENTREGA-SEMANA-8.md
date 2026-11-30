# Entrega — Semana 8 (Verificadores)

## Parágrafo para o dono do negócio

Configuramos o projeto para que nenhuma mudança entre na versão principal sem
passar por quatro checagens automáticas: o código segue o padrão combinado, não
tem erro escondido de tipo, realmente compila e os comportamentos que já
garantimos (por exemplo, "buscar por tecnologia ignora maiúsculas e espaços")
continuam funcionando. Se qualquer uma falhar, o GitHub, onde o código fica
guardado, bloqueia a publicação até alguém corrigir. Não é um aviso que alguém
pode ignorar, é uma trava. Por isso, mesmo que uma pessoa ou um assistente de IA
escreva uma mudança errada, ela não chega à versão principal sozinha: alguma
das checagens pega antes.

## Qual dos 5 sensores mais me salva neste projeto

O teste, e só vale se ele de fato prova alguma coisa. Neste projeto, o filtro por
tecnologia é a função que tudo usa: se ela errar, a lista inteira de perfis fica
errada sem nenhum erro visível. Eu mesmo fiquei com seis testes verdes que não
provavam a ordenação dos nomes (`TESTE-QUE-NAO-PROVA-NADA.md`): o sensor existia
e estava calado. Lint e tipos pegam erro de escrita, mas só o teste pega regra
de negócio errada, e a mutação manual é o jeito de saber se ele está de fato
vigiando.

## Entrega mínima e completa

- CI com 4 jobs distintos (`Lint`, `Type check`, `Build`, `Test`) em todo push e PR.
- Branch protection (ruleset `proteger-main`) exigindo PR e os 4 checks. Push
  direto no `main` recusado; PR com erro de tipo bloqueado (PR #2).
- 3 ciclos red/green/refactor reais: `LOG-RED-GREEN-REFACTOR-1.md` a `-3.md`.
- Teste que não prova nada: `TESTE-QUE-NAO-PROVA-NADA.md`.
- Jobs de dependência no CI: `npm audit --audit-level=high` e `dependency-review`.

## Limitações honestas

- Este repositório (`perfis-pda`) foi criado durante a Semana 8, no lugar do
  projeto original da Semana 2, que não foi localizado.
- Os cenários 1 a 3 de `docs/cenarios.feature` foram escritos junto do código e
  não têm red real. Os cenários 4 a 7 foram feitos com red/green nesta semana.
  Os cenários da Semana 6 não foram localizados.
- Os parágrafos acima foram redigidos com ajuda de IA e precisam da sua leitura
  e ajuste antes do envio.
