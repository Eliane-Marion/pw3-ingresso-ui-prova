import { HttpClient } from '@angular/common/http';
import { EnvironmentInjector, inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Filme } from '../model/filme';

@Injectable({
  providedIn: 'root',
})
export class FilmeService {
  private apiUrl = 'http://localhost:8090/filmes';
  private http = inject(HttpClient);

  findCartaz(): Observable<Filme[]>{
    return this.http.get<Filme[]>(`${this.apiUrl}/em-cartaz`);
  }

  getById(id: number){
    return this.http.get<Filme>(
      `${environment.api}/ filmes/${id}`
    );
  }
  
  //findById(id: Number): Observable<Filme>{
  //  return null;
  //}

  //findSessoesByFilmeId(id: Number): Observable<Sessao[]>{
  //  return null;
  //}

}
