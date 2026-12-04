import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, tap } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductsService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://fakestoreapi.com/products';
  private cache: Product[] | null = null;

  list(): Observable<Product[]> {
    if (this.cache) {
      return of(this.cache);
    }
    return this.http.get<Product[]>(this.apiUrl).pipe(
      tap((items) => (this.cache = items))
    );
  }

  get(id: number): Observable<Product> {
    const found = this.cache?.find((p) => p.id === id);
    if (found) {
      return of(found);
    }
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  create(payload: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, payload).pipe(
      tap((created) => {
        if (this.cache) {
          const nextId = Math.max(0, ...this.cache.map((p) => p.id)) + 1;
          this.cache = [{ ...payload, id: created.id || nextId }, ...this.cache];
        }
      })
    );
  }

  update(id: number, payload: Omit<Product, 'id'>): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, payload).pipe(
      tap(() => {
        if (this.cache) {
          this.cache = this.cache.map((p) => (p.id === id ? { ...payload, id } : p));
        }
      })
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        if (this.cache) {
          this.cache = this.cache.filter((p) => p.id !== id);
        }
      })
    );
  }
}