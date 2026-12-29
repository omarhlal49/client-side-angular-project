import { TestBed } from '@angular/core/testing';
import { ProductCard } from './product-card';

describe('ProductCard', () => {
  it('shows an out-of-stock product', async () => {
    const fixture = TestBed.createComponent(ProductCard);
    fixture.componentRef.setInput('product', {
      name: 'Angular for Beginners', price: 35, category: 'book', stock: 0,
    });
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('Out of stock');
  });
});
