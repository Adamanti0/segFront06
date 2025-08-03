import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comusuarios } from './comusuarios';

describe('Comusuarios', () => {
  let component: Comusuarios;
  let fixture: ComponentFixture<Comusuarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comusuarios]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comusuarios);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
