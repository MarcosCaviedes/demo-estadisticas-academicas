import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pag0 } from './pag-0';

describe('Pag0', () => {
  let component: Pag0;
  let fixture: ComponentFixture<Pag0>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pag0]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pag0);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
