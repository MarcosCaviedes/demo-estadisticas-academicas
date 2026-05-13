import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagInicio } from './pag-inicio';

describe('PagInicio', () => {
  let component: PagInicio;
  let fixture: ComponentFixture<PagInicio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagInicio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagInicio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
