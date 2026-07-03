import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Actor } from '../../../core/interfaces/actor';
import { ActorService } from '../../../core/services/actor.service';

@Component({
  selector: 'app-listar-actores',
  imports: [CommonModule, RouterLink],
  templateUrl: './listar-actores.html',
  styleUrl: './listar-actores.css',
})
export class ListarActores implements OnInit {
  private readonly actorService = inject(ActorService);
  listaActores: Actor[] = [];

  ngOnInit(): void {
    this.cargarActores();
  }

  cargarActores(): void {
    this.actorService.todos().subscribe({
      next: (actores) => {
        this.listaActores = actores;
      },
      error: (error) => console.log(error),
    });
  }

  eliminar(id: number | undefined): void {
    if (!id) {
      return;
    }
    if (!confirm('Desea eliminar el actor?')) {
      return;
    }
    this.actorService.eliminar(id).subscribe({
      next: () => this.cargarActores(),
      error: (error) => console.log(error),
    });
  }
}
