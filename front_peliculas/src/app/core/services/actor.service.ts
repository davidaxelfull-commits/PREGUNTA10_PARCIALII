import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { variables_ambiente } from '../../../environments/environment.developer';
import { Actor } from '../interfaces/actor';

@Injectable({
  providedIn: 'root',
})
export class ActorService {
  private readonly apiurl = variables_ambiente.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  todos(): Observable<Actor[]> {
    return this.http.get<Actor[]>(`${this.apiurl}/actores`);
  }

  uno(id: number): Observable<Actor> {
    return this.http.get<Actor>(`${this.apiurl}/actores/${id}`);
  }

  nuevo(actor: Actor): Observable<Actor> {
    return this.http.post<Actor>(`${this.apiurl}/actores`, actor);
  }

  actualizar(id: number, actor: Actor): Observable<Actor> {
    return this.http.patch<Actor>(`${this.apiurl}/actores/${id}`, actor);
  }

  eliminar(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiurl}/actores/${id}`);
  }
}
