// Importando gerenciador de rotas do express
import { Router } from "express";
import {
  DeletePlayer,
  GetPlayer,
  GetPlayerById,
  PostNewPlayer,
  PatchPlayer,
} from "./controllers/players-controller";
import { GetClubs } from "./controllers/clubs-controller";

// Instanciando gerenciador de rotas
const router = Router();

// Rota para puxar todos os players
router.get("/players", GetPlayer);

// Rota para puxar players específico
router.get("/players/:id", GetPlayerById);

// Inserir player
router.post("/players", PostNewPlayer);

// Deletar player
router.delete("/players/:id", DeletePlayer);

// Atualiza plauers
router.patch("/players/:id", PatchPlayer);

// Rota para listagem de clubes
router.get("/clubs", GetClubs);

// Exportando router por padrão para o app usar
export default router;
