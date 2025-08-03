import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Comdashboard } from './comdashboard';

describe('Comdashboard', () => {
  let component: Comdashboard;
  let fixture: ComponentFixture<Comdashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Comdashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Comdashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
