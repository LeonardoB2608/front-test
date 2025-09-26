import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class EncuestaService {
  private baseUrl = 'http://localhost:8080'; // tu backend

  constructor(private http: HttpClient) {}

  listarEncuestas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/encuestas`);
  }

  crearEncuesta(encuesta: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/encuestas`, encuesta);
  }

  editarEncuesta(id: string, encuesta: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/encuestas/${id}`, encuesta);
  }

  eliminarEncuesta(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/encuestas/${id}`);
  }

  responderEncuesta(respuesta: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/respuestas`, respuesta);
  }

  obtenerResultados(encuestaId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/respuestas/resultados/${encuestaId}`);
  }
}
