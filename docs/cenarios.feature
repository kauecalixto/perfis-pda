# language: pt
Funcionalidade: Listagem de perfis de alunos da PDA

  Cenário: Filtrar perfis por tecnologia
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando filtro pela tecnologia "Python"
    Então vejo Bruno e Carla
    E não vejo Ana

  Cenário: Filtro sem diferenciar maiúsculas e espaços
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando filtro pela tecnologia "  react "
    Então vejo Ana e Carla

  Cenário: Tecnologia sem nenhum perfil
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando filtro pela tecnologia "Rust"
    Então a lista fica vazia

  Cenário: Buscar perfil pelo nome
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando busco pelo nome "AR"
    Então vejo Carla
    E não vejo Ana nem Bruno

  Cenário: Filtrar perfis que dominam todas as tecnologias pedidas
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando filtro por "python" e "react" ao mesmo tempo
    Então vejo apenas Carla
    E não vejo Bruno, que só tem Python

  Cenário: Contar perfis por tecnologia
    Dado os perfis Ana (TypeScript, React), Bruno (Python) e Carla (Python, React)
    Quando peço a contagem de perfis por tecnologia
    Então Python tem 2, React tem 2 e TypeScript tem 1

  Cenário: Nomes listados em ordem alfabética
    Dado os perfis Carla, Ana e Bruno cadastrados nessa ordem
    Quando listo os nomes
    Então vejo Ana, Bruno e Carla, nessa ordem
