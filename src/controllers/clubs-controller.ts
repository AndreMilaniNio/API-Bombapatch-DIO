import { Request, Response } from "express";
import { GetClubsService } from "../services/clubs-services";

export const GetClubs = async (req: Request, res: Response) => {
  const response = await GetClubsService();
  res.status(response.statusCode).json(response.body);
};
