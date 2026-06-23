import { Filme } from "./filme";

// REVISAR PRECO

export interface Sessao {
  id_sessao: number;
  data: string;
  horario: string;
  preco: string;
  sala: string;
  filme: Filme;
}