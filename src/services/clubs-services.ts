import { findAllClubs } from "../repositories/clubs-respository";
import { ok } from "../utils/http-helper";

export const GetClubsService = async () => {
  const data = await findAllClubs();
  const response = ok(data);
  return response;
};
