import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthIntercepter } from './auth.intercepter';

describe('AuthIntercepter', () => {
  let component: AuthIntercepter;
  let fixture: ComponentFixture<AuthIntercepter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthIntercepter]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthIntercepter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
