import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { EncuestaService } from '../../services/encuesta.service';

@Component({
  selector: 'app-encuesta-responder',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './encuesta-responder.component.html'
})
export class EncuestaResponderComponent implements OnInit {

  encuesta: any;
  respuestas: any = {};
  encuestaId: string = '';

  constructor(private service: EncuestaService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.encuestaId = this.route.snapshot.params['id'];
    this.service.listarEncuestas().subscribe(data => {
      this.encuesta = data.find((e:any) => e.id == this.encuestaId);
    });
  }

enviarRespuestas() {
  const respuestasArray = Object.keys(this.respuestas).map(preguntaId => ({
    encuestaId: this.encuestaId,
    preguntaId,
    opcionId: this.respuestas[preguntaId]
  }));

  respuestasArray.forEach(r => {
    this.service.responderEncuesta(r).subscribe({
      next: () => console.log('Respuesta enviada:', r),
      error: err => console.error('Error al enviar respuesta:', err)
    });
  });

  alert('Respuestas enviadas correctamente');
} 
}
