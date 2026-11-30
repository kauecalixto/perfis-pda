export interface Perfil {
  nome: string;
  tecnologias: string[];
}

export function normalizar(texto: string): string {
  return texto.trim().toLowerCase();
}

export function filtrarPorTecnologia(perfis: Perfil[], tecnologia: string): Perfil[] {
  const alvo = normalizar(tecnologia);
  if (alvo === "") {
    return perfis;
  }
  return perfis.filter((perfil) => perfil.tecnologias.some((t) => normalizar(t) === alvo));
}

export function listarNomes(perfis: Perfil[]): string[] {
  return perfis.map((perfil) => perfil.nome).sort((a, b) => a.localeCompare(b, "pt-BR"));
}

function contem(texto: string, trecho: string): boolean {
  return normalizar(texto).includes(normalizar(trecho));
}

export function buscarPorNome(perfis: Perfil[], trecho: string): Perfil[] {
  return perfis.filter((perfil) => contem(perfil.nome, trecho));
}

export function filtrarPorTodasTecnologias(perfis: Perfil[], tecnologias: string[]): Perfil[] {
  const alvos = tecnologias.map(normalizar);
  return perfis.filter((perfil) => {
    const dominadas = perfil.tecnologias.map(normalizar);
    return alvos.every((alvo) => dominadas.includes(alvo));
  });
}

export function contarPorTecnologia(perfis: Perfil[]): Record<string, number> {
  const contagem: Record<string, number> = {};
  for (const perfil of perfis) {
    for (const tecnologia of new Set(perfil.tecnologias.map(normalizar))) {
      contagem[tecnologia] = (contagem[tecnologia] ?? 0) + 1;
    }
  }
  return contagem;
}
