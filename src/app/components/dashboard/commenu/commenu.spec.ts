import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Commenu } from './commenu';

describe('Commenu', () => {
  let component: Commenu;
  let fixture: ComponentFixture<Commenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Commenu]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Commenu);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
