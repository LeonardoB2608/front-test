import { Routes } from '@angular/router';
import { EncuestasListComponent } from './components/encuestas-list/encuestas-list.component';
import { EncuestaResponderComponent } from './components/encuesta-responder/encuesta-responder.component';
import { ResultadosGraficoComponent } from './components/resultados-grafico/resultados-grafico.component';

export const routes: Routes = [
  { path: '', component: EncuestasListComponent },
  { path: 'responder/:id', component: EncuestaResponderComponent },
  { path: 'resultados/:id', component: ResultadosGraficoComponent }
];
