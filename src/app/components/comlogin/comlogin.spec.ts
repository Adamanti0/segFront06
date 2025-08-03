import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comlogin } from './comlogin';

describe('Comlogin', () => {
  let component: Comlogin;
  let fixture: ComponentFixture<Comlogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comlogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comlogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
