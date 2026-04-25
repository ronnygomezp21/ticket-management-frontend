import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AuthService } from '../../app/core/services/auth.service';
import { User, AuthResponse } from '../../app/core/models/user.model';
import { HttpClient } from '@angular/common/http';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });
    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should login and store user data', () => {
    const mockUser: User = { 
      id: '1', 
      name: 'Test User', 
      email: 'test@example.com',
      profile: { id: '1', name: 'CLIENTE', createdAt: '', updatedAt: '' },
      createdAt: '',
      updatedAt: ''
    };
    const mockResponse: AuthResponse = { token: 'mock-token', user: mockUser };
    const credentials = { email: 'test@example.com', password: 'password' };

    service.login(credentials).subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(service.currentUserValue).toEqual(mockUser);
      expect(localStorage.getItem('token')).toBe('mock-token');
      expect(JSON.parse(localStorage.getItem('user')!)).toEqual(mockUser);
    });

    const req = httpMock.expectOne('/api/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should register and store user data', () => {
    const mockUser: User = { 
      id: '1', 
      name: 'Test User', 
      email: 'test@example.com',
      profile: { id: '1', name: 'CLIENTE', createdAt: '', updatedAt: '' },
      createdAt: '',
      updatedAt: ''
    };
    const mockResponse: AuthResponse = { token: 'mock-token', user: mockUser };
    const userData = { name: 'Test User', email: 'test@example.com', password: 'password' };

    service.register(userData).subscribe(response => {
      expect(response).toEqual(mockResponse);
      expect(service.currentUserValue).toEqual(mockUser);
      expect(localStorage.getItem('token')).toBe('mock-token');
    });

    const req = httpMock.expectOne('/api/register');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should logout and clear data', () => {
    localStorage.setItem('token', 'some-token');
    localStorage.setItem('user', JSON.stringify({ name: 'Test' }));
    
    service.logout();
    
    expect(localStorage.getItem('token')).toBeNull();
    expect(localStorage.getItem('user')).toBeNull();
    expect(service.currentUserValue).toBeNull();
  });

  it('should identify SOPORTE role', () => {
    const mockUser: User = { 
      id: '1', 
      name: 'Support User', 
      email: 'support@example.com',
      profile: { id: '1', name: 'SOPORTE', createdAt: '', updatedAt: '' },
      createdAt: '',
      updatedAt: ''
    };
    
    // Manually push to subject via casting if needed or just use login logic
    localStorage.setItem('user', JSON.stringify(mockUser));
    const http = TestBed.inject(HttpClient);
    const newService = new AuthService(http);
    expect(newService.isSoporte()).toBeTrue();
  });
});
