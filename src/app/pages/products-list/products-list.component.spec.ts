import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ProductsListComponent } from './products-list.component';
import { ProductsService } from '../../services/products.service';

describe('ProductsListComponent', () => {
  it('should render products from service', () => {
    const mockService = {
      list: () =>
        of([
          { id: 1, title: 'Soldering Station', price: 85, category: 'tools', description: '60W' },
        ]),
      delete: () => of(void 0),
    };

    TestBed.configureTestingModule({
      imports: [ProductsListComponent],
      providers: [
        provideRouter([]),
        { provide: ProductsService, useValue: mockService },
      ],
    });

    const fixture = TestBed.createComponent(ProductsListComponent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Soldering Station');
  });
});