import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js'; // ✅ solo esto
import { ActivatedRoute } from '@angular/router';
import { EncuestaService } from '../../services/encuesta.service';

@Component({
  selector: 'app-resultados-grafico',
  standalone: true,
  imports: [CommonModule], // ⚡ NO ChartModule
  templateUrl: './resultados-grafico.component.html'
})
export class ResultadosGraficoComponent implements OnInit {
  encuestaId: string = '';
  resultados: any;
  chart: any;

  constructor(private service: EncuestaService, private route: ActivatedRoute) {
    Chart.register(...registerables);
  }

  ngOnInit(): void {
    this.encuestaId = this.route.snapshot.params['id'];
    this.service.obtenerResultados(this.encuestaId).subscribe(data => {
      this.resultados = data;
      this.crearGrafico();
    });
  }

  crearGrafico() {
    const ctx = document.getElementById('grafico') as any;
    const labels = Object.keys(this.resultados);
    const values = Object.values(this.resultados).map((v:any) => Object.values(v)[0]);

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          { label: 'Respuestas', data: values, backgroundColor: 'blue' }
        ]
      }
    });
  }
}
