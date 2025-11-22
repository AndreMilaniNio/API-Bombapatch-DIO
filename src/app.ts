import express, { json } from "express";
import router from "./routes";
import cors from "cors";

// Cria e configura o app
function CreateApp() {
  const app = express();

  // Converte tudo que está no corpo da requisição para formato JSON
  app.use(json()); // Usado para ler o req.body por exemplo (N é igual ao fastfy que lê direto como JSON)

  // Usando rotas
  app.use("/api", router);


  const corsOptions = {
    origin: ["exemplo.com"],
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }

  app.use(cors(
    corsOptions
  ));

  // Retornando o appp
  return app;
}

// Exportando função por padrão
export default CreateApp;
