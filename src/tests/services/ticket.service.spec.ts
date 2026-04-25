import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TicketService } from '../../app/core/services/ticket.service';
import { Ticket, CreateTicketDto, UpdateTicketStatusDto } from '../../app/core/models/ticket.model';

describe('TicketService', () => {
  let service: TicketService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TicketService]
    });
    service = TestBed.inject(TicketService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should get tickets', () => {
    const mockTickets: Ticket[] = [
      { id: '1', title: 'Test', description: 'Desc', status: 'OPEN', priority: 'LOW', user: {}, createdAt: '', updatedAt: '' }
    ];

    service.getTickets().subscribe(tickets => {
      expect(tickets.length).toBe(1);
      expect(tickets).toEqual(mockTickets);
    });

    const req = httpMock.expectOne('/api/tickets');
    expect(req.request.method).toBe('GET');
    req.flush(mockTickets);
  });

  it('should create a ticket', () => {
    const newTicketDto: CreateTicketDto = { title: 'New', description: 'Desc' };
    const mockTicket: Ticket = { id: '1', ...newTicketDto, status: 'OPEN', priority: 'LOW', user: {}, createdAt: '', updatedAt: '' };

    service.createTicket(newTicketDto).subscribe(ticket => {
      expect(ticket).toEqual(mockTicket);
    });

    const req = httpMock.expectOne('/api/tickets');
    expect(req.request.method).toBe('POST');
    req.flush(mockTicket);
  });

  it('should update ticket status', () => {
    const updateDto: UpdateTicketStatusDto = { status: 'IN_PROGRESS' };
    const mockTicket: Ticket = { id: '1', title: 'Test', description: 'Desc', status: 'IN_PROGRESS', priority: 'LOW', user: {}, createdAt: '', updatedAt: '' };

    service.updateTicketStatus('1', updateDto).subscribe(ticket => {
      expect(ticket.status).toBe('IN_PROGRESS');
    });

    const req = httpMock.expectOne('/api/tickets/1');
    expect(req.request.method).toBe('PATCH');
    req.flush(mockTicket);
  });
});
