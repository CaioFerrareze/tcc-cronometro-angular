import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Import necessário

@Component({
  selector: 'app-cronometro-interativo',
  standalone: true,
  imports: [CommonModule], // ✅ Importando o CommonModule
  template: `
    <div
      style="
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100vh;
        font-family: sans-serif;
        text-align: center;
        color: rgba(255, 255, 255, 0.87);
        background-color: #242424;
      "
    >
      <h2>Cronômetro Interativo (Angular)</h2>

      <div style="display: flex; gap: 8px; margin-top: 8px">
        <button (click)="alternarFormato()">Alternar formato ({{ formato }})</button>
        <button (click)="adicionarCronometro()">Adicionar Cronômetro</button>
      </div>

      <div
        style="
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 16px;
          margin-top: 16px;
        "
      >
        <div
          *ngFor="let cronometro of cronometros; let i = index"
          style="
            border: 1px solid #ccc;
            padding: 16px;
            border-radius: 8px;
            width: 240px;
            background-color: #1a1a1a;
          "
        >
          <h3>{{ formatarTempo(cronometro.tempo) }}</h3>

          <div style="display: flex; gap: 8px; justify-content: center">
            <button (click)="iniciarPausar(i)">
              {{ cronometro.rodando ? 'Pausar' : 'Iniciar' }}
            </button>
            <button (click)="zerar(i)">Zerar</button>
            <button (click)="registrarVolta(i)">Volta</button>
          </div>

          <ul style="text-align: left; margin-top: 10px">
            <li *ngFor="let v of cronometro.voltas; let j = index">
              Volta {{ j + 1 }}: {{ formatarTempo(v) }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  `,
})
export class CronometroInterativoComponent implements OnDestroy {
  formato: 'mm:ss' | 'hh:mm:ss' = 'mm:ss';
  cronometros: {
    tempo: number;
    rodando: boolean;
    voltas: number[];
    intervalo?: ReturnType<typeof setInterval> | null;
  }[] = [
      { tempo: 0, rodando: false, voltas: [], intervalo: null },
    ];

  alternarFormato() {
    this.formato = this.formato === 'mm:ss' ? 'hh:mm:ss' : 'mm:ss';
  }

  adicionarCronometro() {
    this.cronometros.push({ tempo: 0, rodando: false, voltas: [], intervalo: null });
  }

  iniciarPausar(index: number) {
    const cron = this.cronometros[index];
    cron.rodando = !cron.rodando;

    if (cron.rodando) {
      cron.intervalo = setInterval(() => (cron.tempo += 100), 100);
    } else {
      if (cron.intervalo) clearInterval(cron.intervalo);
    }
  }

  zerar(index: number) {
    const cron = this.cronometros[index];
    cron.tempo = 0;
  }

  registrarVolta(index: number) {
    const cron = this.cronometros[index];
    cron.voltas.push(cron.tempo);
  }

  formatarTempo(ms: number): string {
    const totalSeg = Math.floor(ms / 1000);
    const horas = Math.floor(totalSeg / 3600);
    const minutos = Math.floor((totalSeg % 3600) / 60);
    const segundos = totalSeg % 60;

    if (this.formato === 'hh:mm:ss') {
      return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(
        2,
        '0'
      )}:${String(segundos).padStart(2, '0')}`;
    }
    return `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
  }

  ngOnDestroy() {
    this.cronometros.forEach((c) => {
      if (c.intervalo) clearInterval(c.intervalo);
    });
  }
}
