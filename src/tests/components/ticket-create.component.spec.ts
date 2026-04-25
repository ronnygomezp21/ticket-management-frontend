import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { TicketCreateComponent } from '../../app/features/tickets/ticket-create/ticket-create.component';
import { TicketService } from '../../app/core/services/ticket.service';
import { RouterTestingModule } from '@angular/router/testing';

describe('TicketCreateComponent', () => {
  let component: TicketCreateComponent;
  let fixture: ComponentFixture<TicketCreateComponent>;
  let ticketServiceSpy: jasmine.SpyObj<TicketService>;
  let router: Router;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('TicketService', ['createTicket']);

    await TestBed.configureTestingModule({
      imports: [
        ReactiveFormsModule,
        RouterTestingModule,
        TicketCreateComponent
      ],
      providers: [
        { provide: TicketService, useValue: spy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TicketCreateComponent);
    component = fixture.componentInstance;
    ticketServiceSpy = TestBed.inject(TicketService) as jasmine.SpyObj<TicketService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ticketService.createTicket on submit if valid', () => {
    ticketServiceSpy.createTicket.and.returnValue(of({} as any));
    const navigateSpy = spyOn(router, 'navigate');

    component.ticketForm.setValue({ title: 'T', priority: 'LOW', description: 'D' });
    component.onSubmit();

    expect(ticketServiceSpy.createTicket).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/tickets']);
  });

  it('should handle error on submit', () => {
    ticketServiceSpy.createTicket.and.returnValue(throwError(() => new Error('Error')));
    component.ticketForm.setValue({ title: 'T', priority: 'LOW', description: 'D' });
    component.onSubmit();
    expect(component.isSubmitting).toBeFalse();
  });
});
