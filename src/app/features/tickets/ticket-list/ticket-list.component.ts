import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TicketService } from '../../../core/services/ticket.service';
import { Ticket } from '../../../core/models/ticket.model';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-ticket-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="glass-panel p-4">
      <div class="d-flex justify-between align-center mb-4">
        <h2>Tickets</h2>
        <a *ngIf="isCliente" routerLink="/tickets/create" class="btn btn-primary">
          ➕ New Ticket
        </a>
      </div>

      <div *ngIf="isLoading" class="text-center py-5">
        <div class="spinner"></div>
        <p class="mt-4 text-secondary">Loading tickets...</p>
      </div>

      <div *ngIf="!isLoading && tickets.length === 0" class="text-center py-5 text-secondary">
        No tickets found.
      </div>

      <div class="ticket-grid" *ngIf="!isLoading && tickets.length > 0">
        <div class="ticket-card glass-panel" *ngFor="let ticket of tickets" [routerLink]="['/tickets', ticket.id]">
          <div class="ticket-header">
            <span class="badge badge-{{ ticket.status | lowercase }}">{{ ticket.status }}</span>
            <span class="badge badge-{{ ticket.priority | lowercase }}">{{ ticket.priority }}</span>
          </div>
          <h3 class="ticket-title">{{ ticket.title }}</h3>
          <p class="ticket-desc">{{ ticket.description | slice:0:100 }}{{ ticket.description.length > 100 ? '...' : '' }}</p>
          
          <div class="ticket-footer">
            <div class="date">{{ ticket.createdAt | date:'mediumDate' }}</div>
            <div class="id">#{{ ticket.id | slice:0:8 }}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .p-4 { padding: 1.5rem; }
    .py-5 { padding-top: 3rem; padding-bottom: 3rem; }
    
    .spinner {
      width: 40px;
      height: 40px;
      border: 4px solid rgba(59, 130, 246, 0.1);
      border-left-color: var(--accent-primary);
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto;
    }
    
    @keyframes spin {
      100% { transform: rotate(360deg); }
    }
    
    .ticket-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }
    
    .ticket-card {
      padding: 1.5rem;
      cursor: pointer;
      transition: all 0.3s ease;
      display: flex;
      flex-direction: column;
    }
    
    .ticket-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
      border-color: rgba(59, 130, 246, 0.3);
    }
    
    .ticket-header {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }
    
    .ticket-title {
      font-size: 1.25rem;
      margin-bottom: 0.75rem;
      color: var(--text-primary);
    }
    
    .ticket-desc {
      color: var(--text-secondary);
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 1.5rem;
      flex-grow: 1;
    }
    
    .ticket-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-top: 1px solid var(--glass-border);
      padding-top: 1rem;
      font-size: 0.8rem;
      color: var(--text-secondary);
    }
    
    .id {
      font-family: monospace;
      background: rgba(0,0,0,0.2);
      padding: 0.2rem 0.4rem;
      border-radius: 4px;
    }
  `]
})
export class TicketListComponent implements OnInit {
  tickets: Ticket[] = [];
  isLoading = true;

  constructor(
    private ticketService: TicketService,
    private authService: AuthService
  ) {}

  get isCliente(): boolean {
    return this.authService.currentUserValue?.profile?.name === 'CLIENTE';
  }

  ngOnInit(): void {
    this.ticketService.getTickets().subscribe({
      next: (data) => {
        this.tickets = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }
}
