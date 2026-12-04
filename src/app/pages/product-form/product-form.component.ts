import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductsService } from '../../services/products.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h2>{{ editId() ? 'Редагування товару' : 'Новий товар' }}</h2>

    <form [formGroup]="form" (ngSubmit)="submit()" class="form">
      <label>
        Назва
        <input type="text" formControlName="title" />
        @if (form.controls.title.touched && form.controls.title.invalid) {
          <small>Мінімум 3 символи</small>
        }
      </label>

      <label>
        Ціна (USD)
        <input type="number" formControlName="price" />
        @if (form.controls.price.touched && form.controls.price.invalid) {
          <small>Ціна має бути більше 0</small>
        }
      </label>

      <label>
        Категорія
        <input type="text" formControlName="category" />
        @if (form.controls.category.touched && form.controls.category.invalid) {
          <small>Обов'язкове поле</small>
        }
      </label>

      <label>
        Опис
        <textarea rows="4" formControlName="description"></textarea>
        @if (form.controls.description.touched && form.controls.description.invalid) {
          <small>Мінімум 5 символів</small>
        }
      </label>

      <div class="actions">
        <button type="submit" [disabled]="form.invalid || saving()">
          {{ saving() ? 'Збереження...' : 'Зберегти' }}
        </button>
        <a routerLink="/products">Скасувати</a>
      </div>
    </form>
  `,
  styles: [`
    .form { display: flex; flex-direction: column; gap: 14px; max-width: 480px; }
    label { display: flex; flex-direction: column; gap: 4px; font-weight: 500; }
    input, textarea { padding: 8px; border: 1px solid #ccc; border-radius: 4px; font: inherit; }
    small { color: #d32f2f; font-weight: normal; }
    .actions { display: flex; gap: 12px; align-items: center; }
    button { padding: 8px 16px; background: #1976d2; color: #fff; border: none; border-radius: 4px; cursor: pointer; }
    button:disabled { opacity: 0.6; cursor: not-allowed; }
  `],
})
export class ProductFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productsService = inject(ProductsService);

  editId = signal<number | null>(null);
  saving = signal<boolean>(false);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [10, [Validators.required, Validators.min(0.01)]],
    category: ['electronics', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(5)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = Number(idParam);
      this.editId.set(id);
      this.productsService.get(id).subscribe((product) => {
        this.form.patchValue({
          title: product.title,
          price: product.price,
          category: product.category,
          description: product.description,
        });
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;
    this.saving.set(true);
    const payload = this.form.getRawValue();
    const id = this.editId();

    const request$ = id
      ? this.productsService.update(id, payload)
      : this.productsService.create(payload);

    request$.subscribe({
      next: () => this.router.navigate(['/products']),
      error: () => this.saving.set(false),
    });
  }
}