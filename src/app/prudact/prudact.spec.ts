import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Prudact } from './prudact';

describe('Prudact', () => {
  let component: Prudact;
  let fixture: ComponentFixture<Prudact>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Prudact],
    }).compileComponents();

    fixture = TestBed.createComponent(Prudact);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
