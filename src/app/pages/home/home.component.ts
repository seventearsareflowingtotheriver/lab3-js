import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="card">
      <h1>Каталог товарів (Angular 22 SPA)</h1>
      <p>Лабораторна робота: компоненти, маршрутизація, HttpClient, RxJS, сигнали та реактивні форми.</p>
      <div class="actions">
        <a routerLink="/products" class="btn">Перейти до каталогу</a>
        <a routerLink="/products/new" class="btn secondary">Додати товар</a>
      </div>
    </section>
  `,
  styles: [`
    .card { padding: 24px; border: 1px solid #ddd; border-radius: 8px; }
    .actions { display: flex; gap: 12px; margin-top: 16px; }
    .btn { padding: 8px 16px; background: #1976d2; color: #fff; text-decoration: none; border-radius: 4px; }
    .btn.secondary { background: #455a64; }
  `],
})
export class HomeComponent {}