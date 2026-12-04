import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuAtractivo } from './menu-atractivo';

describe('MenuAtractivo', () => {
  let component: MenuAtractivo;
  let fixture: ComponentFixture<MenuAtractivo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenuAtractivo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenuAtractivo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
