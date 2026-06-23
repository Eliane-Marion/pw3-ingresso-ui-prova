import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Sessao } from '../model/sessao';

@Injectable({
  providedIn: 'root',
})
export class SessaoService {
  private apiUrl = 'http://localhost:8080/sessao';
  private http = inject(HttpClient);


findAll(): Observable<Sessao[]>{
  return this.http.get<Sessao[]>(this.apiUrl)
}
}

