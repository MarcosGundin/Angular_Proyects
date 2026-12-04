import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Formulari } from './formulari';

describe('Formulari', () => {
  let component: Formulari;
  let fixture: ComponentFixture<Formulari>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Formulari]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Formulari);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
