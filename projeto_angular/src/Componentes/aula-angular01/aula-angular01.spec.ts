import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AulaAngular01 } from './aula-angular01';

describe('AulaAngular01', () => {
  let component: AulaAngular01;
  let fixture: ComponentFixture<AulaAngular01>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AulaAngular01]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AulaAngular01);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
