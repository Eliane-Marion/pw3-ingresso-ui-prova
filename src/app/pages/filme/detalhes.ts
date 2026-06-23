import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Filme } from '../../core/model/filme';
import { Sessao } from '../../core/model/sessao';
import { Observable } from 'rxjs';
import { FilmeService } from '../../core/services/filme-service';

@Component({
  selector: 'app-detalhes',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule],
  templateUrl: './detalhes.html',
  styleUrl: './detalhes.css'
})
export class DetalhesComponent implements OnInit {

  private route = inject(ActivatedRoute);
  private filmeService = inject(FilmeService);

  filme$!: Observable<Filme>;
  sessoes$!: Observable<Sessao[]>;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      const id = Number(idParam);
      this.filme$ = this.filmeService.findById(id);
      this.sessoes$ = this.filmeService.findSessoesByFilmeId(id);
    }
  }
}
