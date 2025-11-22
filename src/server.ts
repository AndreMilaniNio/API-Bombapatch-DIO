import "dotenv/config";
import CreateApp from "./app";

// Puxando dados do .env, ou então trocando-os por dados padrões
const PORT: number = Number(process.env.PORT);

const HOST: string = String(process.env.HOST); // aceita acessos externos

const app = CreateApp()

// Porta em que o servidor se encontra.
async function StartServer() {
  try {
    // Rodando porta da aplicação
    app
      .listen(PORT, HOST, () => {
        console.log(`Servidor rodando!`);
      })
      // Captura erros do servidor quando ligado (porta ocupada, permissão negada, etc)
      .on("error", (error) => {
        console.error("Erro no servidor:", error.message);
      });
  } catch (error) {
    //   Pegando erros caso o servidor não rode
    console.error("Falha ao iniciar o servidor:", error);
    process.exit(1);
  }
}

StartServer();
