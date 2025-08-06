import { Component } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import {
  NavigationEnd,
  Router,
  RouterModule,
  RouterOutlet,
} from '@angular/router';
import { SharedModule } from './shared/shared.module';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SharedModule, MatSlideToggleModule, RouterModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'To Do List';
  currentSection = '';

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        switch (event.url) {
          case '/tasks':
            this.currentSection = 'Notas';
            break;
          case '/archived-tasks':
            this.currentSection = 'Notas Archivadas';
            break;
          case '/tags':
            this.currentSection = 'Etiquetas';
            break;
        }
      }
    });
  }
}
