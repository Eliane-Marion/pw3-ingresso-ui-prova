import { Filme } from "./filme";

export interface Sessao {
  id: number;
  data : Date;
  horario : TimeRanges;
  preco : number;
  sala : string;
  filme : Filme;
}
