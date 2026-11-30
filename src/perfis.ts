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
