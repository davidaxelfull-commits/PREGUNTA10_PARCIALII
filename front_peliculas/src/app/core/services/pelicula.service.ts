import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { variables_ambiente } from '../../../environments/environment.developer';
import { Pelicula } from '../interfaces/pelicula';

@Injectable({
  providedIn: 'root',
})
export class PeliculaService {
  private readonly apiurl = variables_ambiente.apiBaseUrl;

  constructor(private readonly http: HttpClient) {}

  todos(): Observable<Pelicula[]> {
    return this.http.get<Pelicula[]>(`${this.apiurl}/peliculas`);
  }

  uno(id: number): Observable<Pelicula> {
    return this.http.get<Pelicula>(`${this.apiurl}/peliculas/${id}`);
  }

  nuevo(pelicula: Pelicula): Observable<Pelicula> {
    return this.http.post<Pelicula>(`${this.apiurl}/peliculas`, pelicula);
  }

  actualizar(id: number, pelicula: Pelicula): Observable<Pelicula> {
    return this.http.patch<Pelicula>(`${this.apiurl}/peliculas/${id}`, pelicula);
  }

  eliminar(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiurl}/peliculas/${id}`);
  }

  asignarActores(id: number, actoresIds: number[]): Observable<Pelicula> {
    return this.http.post<Pelicula>(`${this.apiurl}/peliculas/${id}/actores`, {
      actoresIds,
    });
  }
}
