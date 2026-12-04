import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="navbar">
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Головна</a>
      <a routerLink="/products" routerLinkActive="active">Товари</a>
      <a routerLink="/products/new" routerLinkActive="active">Додати товар</a>
    </header>
    <main class="container">
      <router-outlet />
    </main>
  `,
  styles: [`
    .navbar { display: flex; gap: 16px; padding: 14px 24px; background: #263238; }
    .navbar a { color: #eceff1; text-decoration: none; font-weight: 500; }
    .navbar a.active { color: #64b5f6; border-bottom: 2px solid #64b5f6; }
    .container { max-width: 1000px; margin: 24px auto; padding: 0 16px; }
  `],
})
export class App {}