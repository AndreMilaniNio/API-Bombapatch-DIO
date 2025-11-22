// Interface que define o formato padrão de uma resposta HTTP
interface HttpResponse {
  statusCode: number;
  body: any;
}

export { HttpResponse };
