import { Request, Response } from "express";
import {
  DeletePlayerService,
  GetPlayerByIdService,
  GetPlayerService,
  PatchPlayerService,
  PostNewPlayerService,
} from "../services/players-services";
import { StatisticsModel } from "../models/statitistics-model";

// Pegando erro interno
const internalError = (res: Response, error: unknown) => {
  const err = error as Error;
  console.error("Erro:", err.message);

  return res.status(500).json({
    message: "Erro interno no servidor",
    error: err.message,
  });
};

// Listando players
export const GetPlayer = async (req: Request, res: Response) => {
  try {
    const httpResponse = await GetPlayerService();
    return res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    return internalError(res, error);
  }
};

// Pegando player por Id
export const GetPlayerById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const httpResponse = await GetPlayerByIdService(id);
    return res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    return internalError(res, error);
  }
};

// Criando novo player
export const PostNewPlayer = async (req: Request, res: Response) => {
  try {
    const httpResponse = await PostNewPlayerService(req.body);
    return res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    return internalError(res, error);
  }
};

// Deletando player
export const DeletePlayer = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const httpResponse = await DeletePlayerService(id);
    return res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    return internalError(res, error);
  }
};

// Patch no player
export const PatchPlayer = async (req: Request, res: Response) => {
  try {
    console.log(req.body);
    const id = parseInt(req.params.id);
    const bodyValue: StatisticsModel = req.body;
    
    const httpResponse = await PatchPlayerService(id, bodyValue);
    return res.status(httpResponse.statusCode).json(httpResponse.body);
  } catch (error) {
    return internalError(res, error);
  }
};
