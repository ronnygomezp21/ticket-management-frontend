import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ticket, CreateTicketDto, UpdateTicketStatusDto } from '../models/ticket.model';

@Injectable({
  providedIn: 'root'
})
export class TicketService {
  constructor(private http: HttpClient) {}

  getTickets(): Observable<Ticket[]> {
    return this.http.get<Ticket[]>('/api/tickets');
  }

  createTicket(data: CreateTicketDto): Observable<Ticket> {
    return this.http.post<Ticket>('/api/tickets', data);
  }

  updateTicketStatus(id: string, data: UpdateTicketStatusDto): Observable<Ticket> {
    return this.http.patch<Ticket>(`/api/tickets/${id}`, data);
  }
}
