import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { RegisterComponent } from '../../app/features/auth/register/register.component';
import { AuthService } from '../../app/core/services/auth.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let router: Router;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('AuthService', ['register']);

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        RouterTestingModule,
        RegisterComponent
      ],
      providers: [
        { provide: AuthService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call authService.register on submit if valid', () => {
    authServiceSpy.register.and.returnValue(of({ token: 't', user: {} as any }));
    const navigateSpy = spyOn(router, 'navigate');

    component.registerForm.setValue({ name: 'Test', email: 'test@example.com', password: 'password' });
    component.onSubmit();

    expect(authServiceSpy.register).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/tickets']);
  });

  it('should handle registration error', () => {
    authServiceSpy.register.and.returnValue(throwError(() => new Error('Error')));
    component.registerForm.setValue({ name: 'Test', email: 'test@example.com', password: 'password' });
    component.onSubmit();
    expect(component.isLoading).toBeFalse();
  });
});
