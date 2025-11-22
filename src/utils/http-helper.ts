import { HttpResponse } from "../models/http-response-model";

// Função utilitária que cria uma resposta HTTP de sucesso (status 200)
export const ok = async (data: any): Promise<HttpResponse> => {
  return {
    statusCode: 200,
    body: data,
  };
};

// Função utilitária que cria uma resposta HTTP de criado (status 201)
export const createdContent = async (): Promise<HttpResponse> => {
  return {
    statusCode: 201,
    body: {
      message: "sucessful",
    },
  };
};

// Função utilitária que cria uma resposta HTTP de sem conteúdo (status 204)
export const noContent = async (): Promise<HttpResponse> => {
  return {
    statusCode: 204,
    body: null,
  };
};

// Função utilitária que cria uma resposta HTTP de bad request (status 400)
export const badRequest = async (): Promise<HttpResponse> => {
  return {
    statusCode: 400,
    body: null,
  };
};
