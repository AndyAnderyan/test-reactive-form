import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HobbyInputComponent } from './hobby-input.component';

describe('HobbyInput', () => {
  let component: HobbyInputComponent;
  let fixture: ComponentFixture<HobbyInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HobbyInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HobbyInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
