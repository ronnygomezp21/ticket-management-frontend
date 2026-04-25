import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketDetailComponent } from '../../app/features/tickets/ticket-detail/ticket-detail.component';
import { TicketService } from '../../app/core/services/ticket.service';
import { AuthService } from '../../app/core/services/auth.service';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';

describe('TicketDetailComponent', () => {
  let component: TicketDetailComponent;
  let fixture: ComponentFixture<TicketDetailComponent>;
  let ticketServiceSpy: jasmine.SpyObj<TicketService>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    const tSpy = jasmine.createSpyObj('TicketService', ['getTickets', 'updateTicketStatus']);
    const aSpy = jasmine.createSpyObj('AuthService', ['isSoporte']);

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        RouterTestingModule,
        TicketDetailComponent
      ],
      providers: [
        { provide: TicketService, useValue: tSpy },
        { provide: AuthService, useValue: aSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => '1' } }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TicketDetailComponent);
    component = fixture.componentInstance;
    ticketServiceSpy = TestBed.inject(TicketService) as jasmine.SpyObj<TicketService>;
    authServiceSpy = TestBed.inject(AuthService) as jasmine.SpyObj<AuthService>;
  });

  it('should create', () => {
    ticketServiceSpy.getTickets.and.returnValue(of([]));
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  it('should load ticket data on init', () => {
    const mockTicket = { id: '1', title: 'T1', status: 'OPEN', user: { name: 'U' } } as any;
    ticketServiceSpy.getTickets.and.returnValue(of([mockTicket]));
    
    fixture.detectChanges();
    
    expect(component.ticket).toEqual(mockTicket);
    expect(component.statusForm.value.status).toBe('OPEN');
  });

  it('should update ticket status', () => {
    component.ticket = { id: '1', status: 'OPEN' } as any;
    const updatedTicket = { id: '1', status: 'IN_PROGRESS' } as any;
    ticketServiceSpy.updateTicketStatus.and.returnValue(of(updatedTicket));
    
    component.statusForm.setValue({ status: 'IN_PROGRESS' });
    component.updateStatus();
    
    expect(ticketServiceSpy.updateTicketStatus).toHaveBeenCalledWith('1', { status: 'IN_PROGRESS' });
    expect(component.ticket?.status).toBe('IN_PROGRESS');
  });
});
