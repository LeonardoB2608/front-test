import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { EncuestaService } from '../../services/encuesta.service';

@Component({
  selector: 'app-encuestas-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './encuestas-list.component.html'
})
export class EncuestasListComponent implements OnInit {

  encuestas: any[] = [];
  titulo: string = '';
  preguntas: any[] = [];

  constructor(public service: EncuestaService) {}

  ngOnInit(): void {
    this.cargarEncuestas();
  }

  cargarEncuestas() {
    this.service.listarEncuestas().subscribe({
      next: data => this.encuestas = data,
      error: err => console.error('Error al cargar encuestas', err)
    });
  }

  agregarPregunta() {
    this.preguntas.push({ texto: '', opciones: [] });
  }

  agregarOpcion(pregunta: any) {
    pregunta.opciones.push({ texto: '' });
  }

  eliminarPregunta(index: number) {
    this.preguntas.splice(index, 1);
  }

  eliminarOpcion(pregunta: any, index: number) {
    pregunta.opciones.splice(index, 1);
  }

  crearEncuesta() {
    if (!this.titulo || this.preguntas.length === 0) return;
    const encuesta = { titulo: this.titulo, preguntas: this.preguntas };
    this.service.crearEncuesta(encuesta).subscribe(() => {
      this.titulo = '';
      this.preguntas = [];
      this.cargarEncuestas();
    });
  }

  editarEncuesta(encuesta: any) {
    const nuevoTitulo = prompt('Editar título de la encuesta', encuesta.titulo);
    if (!nuevoTitulo) return;
    this.service.editarEncuesta(encuesta.id, { ...encuesta, titulo: nuevoTitulo }).subscribe(() => this.cargarEncuestas());
  }

  eliminarEncuesta(id: string) {
    if (!confirm('¿Eliminar esta encuesta?')) return;
    this.service.eliminarEncuesta(id).subscribe(() => this.cargarEncuestas());
  }
}
