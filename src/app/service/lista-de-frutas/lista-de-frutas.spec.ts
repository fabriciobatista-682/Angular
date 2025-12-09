import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaDeFrutas } from './lista-de-frutas';

describe('ListaDeFrutas', () => {
  let component: ListaDeFrutas;
  let fixture: ComponentFixture<ListaDeFrutas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaDeFrutas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaDeFrutas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
