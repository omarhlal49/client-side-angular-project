import { TestBed } from '@angular/core/testing';
import { Shop } from './shop';

describe('Shop', () => {
  it('updates the cart total and clears the cart', () => {
    const component = TestBed.runInInjectionContext(() => new Shop());
    component.onAddToCart(component.products()[0]);
    component.onAddToCart(component.products()[3]);
    expect(component.cart().length).toBe(2);
    expect(component.total()).toBe(160);
    component.clearCart();
    expect(component.total()).toBe(0);
  });
});
