import { Filme } from "./filme";

export interface Sessao {
  id: number;
  data: String;
  horario: String;
  preco: number;
  sala: String;
  filme: Filme;
}
