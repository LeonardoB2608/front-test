import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule, RouterOutlet],
  template: `
    <nav style="padding: 10px; background: #007bff; color: white;">
      <a routerLink="/" style="margin-right: 10px; color:white;">Encuestas</a>
    </nav>
    <div style="padding: 20px;">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {}
