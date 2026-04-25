import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketListComponent } from '../../app/features/tickets/ticket-list/ticket-list.component';
import { TicketService } from '../../app/core/services/ticket.service';
import { AuthService } from '../../app/core/services/auth.service';
import { of, throwError } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';
import { Ticket } from '../../app/core/models/ticket.model';

describe('TicketListComponent', () => {
  let component: TicketListComponent;
  let fixture: ComponentFixture<TicketListComponent>;
  let ticketServiceSpy: jasmine.SpyObj<TicketService>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    const tSpy = jasmine.createSpyObj('TicketService', ['getTickets']);
    const aSpy = jasmine.createSpyObj('AuthService', ['currentUserValue']);

    await TestBed.configureTestingModule({
      imports: [
        RouterTestingModule,
        TicketListComponent
      ],
      providers: [
        { provide: TicketService, useValue: tSpy },
        { provide: AuthService, useValue: aSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TicketListComponent);
    component = fixture.componentInstance;
    ticketServiceSpy = TestBed.inject(TicketService) as jasmine.SpyObj<TicketService>;
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  it('should create', () => {
    ticketServiceSpy.getTickets.and.returnValue(of([]));
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load tickets on init', () => {
    const mockTickets: Ticket[] = [
      { id: '1', title: 'T1', description: 'D1', status: 'OPEN', priority: 'LOW', user: {}, createdAt: '', updatedAt: '' }
    ];
    ticketServiceSpy.getTickets.and.returnValue(of(mockTickets));
    
    fixture.detectChanges(); // triggers ngOnInit
    
    expect(component.tickets.length).toBe(1);
    expect(component.isLoading).toBeFalse();
  });

  it('should handle error on load', () => {
    ticketServiceSpy.getTickets.and.returnValue(throwError(() => new Error('Error')));
    
    fixture.detectChanges();
    
    expect(component.isLoading).toBeFalse();
    expect(component.tickets.length).toBe(0);
  });

  it('should identify cliente correctly', () => {
    (authServiceSpy as any).currentUserValue = { profile: { name: 'CLIENTE' } };
    expect(component.isCliente).toBeTrue();
    
    (authServiceSpy as any).currentUserValue = { profile: { name: 'SOPORTE' } };
    expect(component.isCliente).toBeFalse();
  });
});
