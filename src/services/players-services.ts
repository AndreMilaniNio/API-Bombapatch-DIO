import { response } from "express";
import { PlayerModel } from "../models/player-model";
import { StatisticsModel } from "../models/statitistics-model";
import * as PlayerRepository from "../repositories/players-repository";
import {
  badRequest,
  createdContent,
  noContent,
  ok,
} from "../utils/http-helper";

// Serviço para GET ALL
export const GetPlayerService = async () => {
  // Puxando todos os players do repositorie
  const data = await PlayerRepository.findAllPlayers();
  let response = null;

  if (data) {
    // Esperando retonar com padrão da interface ok
    response = await ok(data);
  } else {
    // Esperando retonar com padrão da interface noContent
    response = await noContent();
  }

  return response;
};

// Serviço para GET by ID
export const GetPlayerByIdService = async (id: number) => {
  // Pedir dados do repository
  const data = await PlayerRepository.findPlayersById(id);
  let response = null;

  // Se tiver data
  if (data) {
    response = await ok(data);
  } else {
    response = await noContent();
  }

  return response;
};

// Serviço para POST
export const PostNewPlayerService = async (player: PlayerModel) => {
  let response = null;
  // Verifica se o objeto está vazio
  if (Object.keys(player).length !== 0) {
    await PlayerRepository.insertPlayer(player);
    response = await createdContent();
  } else {
    response = await badRequest();
  }
  return response;
};

// Serviço para DELETE
export const DeletePlayerService = async (id: number) => {
  let response = null;
  const isDeleted = await PlayerRepository.deleteOnePlayer(id);
  if (isDeleted) {
    response = await ok({ message: "Deleted" });
  } else {
    response = await badRequest();
  }
  return response;
};

// Serviço para PATCH no PLAYER
export const PatchPlayerService = async (
  id: number,
  statistics: StatisticsModel
) => {
  const data = await PlayerRepository.findPlayerByIdAndModify(id, statistics);
  let response = null;

  if (!data) {
    response = await badRequest();
  } else {
    response = await ok(data);
  }

  return response;
};
