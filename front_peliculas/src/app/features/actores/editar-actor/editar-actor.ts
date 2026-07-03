import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Actor } from '../../../core/interfaces/actor';
import { ActorService } from '../../../core/services/actor.service';

@Component({
  selector: 'app-editar-actor',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './editar-actor.html',
  styleUrl: './editar-actor.css',
})
export class EditarActor {
  private readonly fb = inject(FormBuilder);
  private readonly actorService = inject(ActorService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  idActor = Number(this.route.snapshot.paramMap.get('id'));

  frmActor = this.fb.group({
    nombre: new FormControl('', Validators.required),
    apellido: new FormControl('', Validators.required),
    fecha_nacimiento: new FormControl('', Validators.required),
    nacionalidad: new FormControl('', Validators.required),
  });

  constructor() {
    this.cargarActor();
  }

  cargarActor(): void {
    this.actorService.uno(this.idActor).subscribe({
      next: (actor) => this.frmActor.patchValue(actor),
      error: (error) => console.log(error),
    });
  }

  guardar(): void {
    const actor = this.frmActor.value as Actor;
    this.actorService.actualizar(this.idActor, actor).subscribe({
      next: () => this.router.navigate(['/actores']),
      error: (error) => console.log(error),
    });
  }
}
