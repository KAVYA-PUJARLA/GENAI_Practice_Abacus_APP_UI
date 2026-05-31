import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AbacusBoardComponent } from './abacus-board.component';

describe('AbacusBoardComponent', () => {
  let component: AbacusBoardComponent;
  let fixture: ComponentFixture<AbacusBoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AbacusBoardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AbacusBoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
