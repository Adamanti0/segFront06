import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';
import { Intusuarios } from '../interfaces/intusuarios';

@Injectable({
  providedIn: 'root'
})

export class Serlogin {

  private http = inject(HttpClient);
  private myAppUrl: string = environment.endpoint;
  private myApiUrl: string = 'api/login';

  verificarCorreo(usuario: any): Observable<any>{
    return this.http.post<string>(`${this.myAppUrl}${this.myApiUrl}/verificarCorreo`, usuario);
  }

  verificarPassword(usuario: any): Observable<any>{
    return this.http.post<string>(`${this.myAppUrl}${this.myApiUrl}/verificarPassword`, usuario);
  }
}
