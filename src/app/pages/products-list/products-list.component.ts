import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ProductsService } from '../../services/products.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [FormsModule, RouterLink, CurrencyPipe],
  template: `
    <div class="toolbar">
      <h2>Список товарів</h2>
      <div class="controls">
        <select [ngModel]="selectedCategory()" (ngModelChange)="selectedCategory.set($event)">
          <option value="">Усі категорії</option>
          @for (cat of categories(); track cat) {
            <option [value]="cat">{{ cat }}</option>
          }
        </select>
        <a routerLink="/products/new" class="btn">+ Новий товар</a>
      </div>
    </div>

    @if (loading()) {
      <p>Завантаження...</p>
    } @else if (error()) {
      <p class="error">{{ error() }}</p>
    } @else {
      <div class="grid">
        @for (item of filteredProducts(); track item.id) {
          <article class="item">
            <h3><a [routerLink]="['/products', item.id]">{{ item.title }}</a></h3>
            <span class="badge">{{ item.category }}</span>
            <p class="price">{{ item.price | currency:'USD' }}</p>
            <div class="row">
              <a [routerLink]="['/products', item.id]">Деталі</a>
              <a [routerLink]="['/products', item.id, 'edit']">Редагувати</a>
              <button type="button" (click)="remove(item.id)">Видалити</button>
            </div>
          </article>
        } @empty {
          <p>Товарів не знайдено.</p>
        }
      </div>
    }
  `,
  styles: [`
    .toolbar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
    .controls { display: flex; gap: 10px; }
    select, .btn, button { padding: 6px 12px; border-radius: 4px; border: 1px solid #ccc; }
    .btn { background: #1976d2; color: #fff; text-decoration: none; border: none; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
    .item { border: 1px solid #e0e0e0; border-radius: 8px; padding: 16px; display: flex; flex-direction: column; gap: 8px; }
    .badge { font-size: 12px; background: #eee; padding: 2px 8px; border-radius: 12px; width: fit-content; }
    .price { font-weight: bold; margin: 4px 0; }
    .row { display: flex; gap: 10px; align-items: center; margin-top: auto; }
    button { background: #d32f2f; color: #fff; border: none; cursor: pointer; }
    .error { color: #d32f2f; }
  `],
})
export class ProductsListComponent implements OnInit {
  private productsService = inject(ProductsService);

  products = signal<Product[]>([]);
  selectedCategory = signal<string>('');
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  categories = computed(() =>
    Array.from(new Set(this.products().map((p) => p.category)))
  );

  filteredProducts = computed(() => {
    const cat = this.selectedCategory();
    return cat ? this.products().filter((p) => p.category === cat) : this.products();
  });

  ngOnInit(): void {
    this.productsService.list().subscribe({
      next: (data) => {
        this.products.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Помилка завантаження списку товарів.');
        this.loading.set(false);
      },
    });
  }

  remove(id: number): void {
    this.productsService.delete(id).subscribe({
      next: () => {
        this.products.update((items) => items.filter((p) => p.id !== id));
      },
      error: () => this.error.set('Не вдалося видалити товар.'),
    });
  }
}