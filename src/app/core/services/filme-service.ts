import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Filme } from '../model/filme';

@Injectable({
  providedIn: 'root',
})
export class FilmeService {

  private apiUrl = 'http://localhost:8090/filmes';
  private http = inject(HttpClient);

  findAll(): Observable<Filme[]> {
    return this.http.get<Filme[]>(this.apiUrl);
  }

  findCartaz(): Observable<Filme[]> {
    return this.http.get<Filme[]>(`${this.apiUrl}/em-cartaz`);
  }

}