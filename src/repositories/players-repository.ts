// Importando modelo que o player deve seguir
import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statitistics-model";

// Criando um vetor de Players
const database: PlayerModel[] = [
  {
    id: 1,
    name: "Lionel Messi",
    club: "Paris Saint-Germain",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65,
    },
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Al Nassr",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 91,
      Pace: 87,
      Shooting: 93,
      Passing: 82,
      Dribbling: 88,
      Defending: 35,
      Physical: 78,
    },
  },
];

// Função que me retorna todos os Players
export const findAllPlayers = async (): Promise<PlayerModel[]> => {
  return database;
};

// Função que retorna players somente por Id
export const findPlayersById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return database.find((player) => player.id === id);
};

export const insertPlayer = async (player: PlayerModel) => {
  // Jogando player no database
  database.push(player);
};

export const deleteOnePlayer = async (id: number) => {
  const index = database.findIndex((p) => p.id === id);

  // Deletando a partir do index
  if (index !== -1) {
    database.splice(index, 1);
    return true;
  }

  return false;
};

export const findPlayerByIdAndModify = async (
  id: number,
  statistics: StatisticsModel
) => {
  // Achando o player
  const playerIndex = database.findIndex((player) => player.id === id);

  if (playerIndex === -1) {
    return null;
  }

  database[playerIndex].statistics = statistics;

  return database[playerIndex];
};
