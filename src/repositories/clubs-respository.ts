import { ClubModel } from "../models/club-model";
// Importando parte do sistema que lê arquivos
import fs from "fs/promises";

// Função que me retorna todos os Clubes
export const findAllClubs = async (): Promise<ClubModel[]> => {
  // Lê o arquivo clubs.json, localizado na pasta ../data
  // readFile retorna o conteúdo do arquivo como string
  const data = await fs.readFile("./src/data/clubs.json", "utf-8");

  // Converte o texto lido do arquivo (JSON) em um array de objetos ClubModel
  const clubs: ClubModel[] = JSON.parse(data);
  return clubs;
};
