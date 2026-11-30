import { filtrarPorTecnologia, listarNomes, type Perfil } from "./perfis.js";

const perfis: Perfil[] = [
  { nome: "Ana", tecnologias: ["TypeScript", "React"] },
  { nome: "Bruno", tecnologias: ["Python"] },
  { nome: "Carla", tecnologias: ["Python", "React"] },
];

const tecnologia = process.argv[2] ?? "";
console.log(listarNomes(filtrarPorTecnologia(perfis, tecnologia)).join("\n"));
