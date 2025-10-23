import { Component } from '@angular/core';
import { CronometroInterativoComponent } from './cronometro-interativo/cronometro-interativo.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CronometroInterativoComponent],
  template: `<app-cronometro-interativo></app-cronometro-interativo>`,
})
export class AppComponent {}
