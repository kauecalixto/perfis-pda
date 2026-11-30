import { describe, expect, it } from "vitest";
import {
  buscarPorNome,
  contarPorTecnologia,
  filtrarPorTecnologia,
  filtrarPorTodasTecnologias,
  listarNomes,
  type Perfil,
} from "../src/perfis.js";

const perfis: Perfil[] = [
  { nome: "Ana", tecnologias: ["TypeScript", "React"] },
  { nome: "Bruno", tecnologias: ["Python"] },
  { nome: "Carla", tecnologias: ["Python", "React"] },
];

describe("Listagem de perfis de alunos da PDA", () => {
  it("Cenário 1: filtrar perfis por tecnologia", () => {
    const nomes = listarNomes(filtrarPorTecnologia(perfis, "Python"));
    expect(nomes).toEqual(["Bruno", "Carla"]);
    expect(nomes).not.toContain("Ana");
  });

  it("Cenário 2: filtro sem diferenciar maiúsculas e espaços", () => {
    const nomes = listarNomes(filtrarPorTecnologia(perfis, "  react "));
    expect(nomes).toEqual(["Ana", "Carla"]);
  });

  it("Cenário 3: tecnologia sem nenhum perfil", () => {
    expect(filtrarPorTecnologia(perfis, "Rust")).toEqual([]);
  });

  it("Cenário 4: buscar perfil pelo nome", () => {
    const nomes = listarNomes(buscarPorNome(perfis, "AR"));
    expect(nomes).toEqual(["Carla"]);
    expect(nomes).not.toContain("Ana");
    expect(nomes).not.toContain("Bruno");
  });

  it("Cenário 5: filtrar perfis que dominam todas as tecnologias pedidas", () => {
    const nomes = listarNomes(filtrarPorTodasTecnologias(perfis, ["python", "react"]));
    expect(nomes).toEqual(["Carla"]);
    expect(nomes).not.toContain("Bruno");
  });

  it("Cenário 6: contar perfis por tecnologia", () => {
    expect(contarPorTecnologia(perfis)).toEqual({ python: 2, react: 2, typescript: 1 });
  });

  it("Cenário 7: nomes listados em ordem alfabética, mesmo com a entrada fora de ordem", () => {
    const desordenados: Perfil[] = [
      { nome: "Carla", tecnologias: ["Python"] },
      { nome: "Ana", tecnologias: ["React"] },
      { nome: "Bruno", tecnologias: ["Python"] },
    ];
    expect(listarNomes(desordenados)).toEqual(["Ana", "Bruno", "Carla"]);
  });
});
