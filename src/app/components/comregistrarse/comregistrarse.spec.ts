import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comregistrarse } from './comregistrarse';

describe('Comregistrarse', () => {
  let component: Comregistrarse;
  let fixture: ComponentFixture<Comregistrarse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comregistrarse]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comregistrarse);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
