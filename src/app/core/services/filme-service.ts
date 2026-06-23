import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Filme } from '../model/filme';
import { Sessao } from '../model/sessao';

@Injectable({
  providedIn: 'root',
})
export class FilmeService {
  private apiUrl = 'http://localhost:8080';
  private http = inject(HttpClient);

  findCartaz(): Observable<Filme[]> {
    return this.http.get<Filme[]>(`${this.apiUrl}/filmes/em-cartaz`);
  }
  
  findById(id: number): Observable<Filme> {
    return this.http.get<Filme>(`${this.apiUrl}/filmes/${id}`);
  }

  findSessoesByFilmeId(id: number): Observable<Sessao[]> {
    return this.http.get<Sessao[]>(`${this.apiUrl}/sessoes/filme/${id}`);
  }
}
