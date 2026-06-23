import { Data } from "@angular/router";
import { Filme } from "./filme";

export interface Sessao {
  id: number;
  data: Data;
  horario: number;
  preco: number;
  sala?: string;
  filme:Filme
}
