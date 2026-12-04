import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [RouterLink, CurrencyPipe],
  template: `
    @if (loading()) {
      <p>Завантаження деталей...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
    } @else if (product(); as p) {
      <article class="details">
        <h2>{{ p.title }}</h2>
        <p><strong>Категорія:</strong> {{ p.category }}</p>
        <p><strong>Ціна:</strong> {{ p.price | currency:'USD' }}</p>
        <p>{{ p.description }}</p>
        @if (p.image) {
          <img [src]="p.image" [alt]="p.title" width="180" />
        }
        <div class="actions">
          <a routerLink="/products">← Назад до списку</a>
          <a [routerLink]="['/products', p.id, 'edit']">Редагувати</a>
        </div>
      </article>
    }
  `,
  styles: [`
    .details { border: 1px solid #ddd; padding: 20px; border-radius: 8px; max-width: 600px; }
    .actions { display: flex; gap: 16px; margin-top: 20px; }
    .error { color: #d32f2f; }
  `],
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productsService = inject(ProductsService);

  product = signal<Product | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productsService.get(id).subscribe({
      next: (data) => {
        this.product.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Товар не знайдено.');
        this.loading.set(false);
      },
    });
  }
}