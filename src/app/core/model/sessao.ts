import { Filme } from "./filme";

export interface Sessao {
  id: number;
  data?: string;
  horario?: number;
  preco?: number;
  sala?: string;
  filme?: Filme;
  
}
