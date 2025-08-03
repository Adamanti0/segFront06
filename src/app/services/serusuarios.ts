import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Intusuarios } from '../interfaces/intusuarios';

@Injectable({
  providedIn: 'root'
})

export class Serusuarios {

  private http = inject(HttpClient);
  private myAppUrl: string = environment.endpoint;
  private myApiUrl: string = 'api/usuarios';

  registrarse(usuario: Intusuarios): Observable<any>{
    return this.http.post(`${this.myAppUrl}${this.myApiUrl}/nuevoUsuario`, usuario);
  }

  activar(usuario: Intusuarios): Observable<any>{
    return this.http.post(`${this.myAppUrl}${this.myApiUrl}/activarUsuario`, usuario);
  }

  desbloquearUsuario(data: any): Observable<any> {
    return this.http.post(`${this.myAppUrl}${this.myApiUrl}/desbloquearUsuario`, data);
  }

  obtenerPreguntaDesbloqueo(correo: string): Observable<any> {
    return this.http.post(`${this.myAppUrl}${this.myApiUrl}/obtenerPreguntaDesbloqueo`, { correo });
  }
}
