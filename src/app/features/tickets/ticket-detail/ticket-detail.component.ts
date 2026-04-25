import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TicketService } from '../../../core/services/ticket.service';
import { AuthService } from '../../../core/services/auth.service';
import { Ticket } from '../../../core/models/ticket.model';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="glass-panel detail-panel" *ngIf="ticket">
      <div class="d-flex justify-between align-center mb-4 border-bottom pb-3">
        <div>
          <h2>{{ ticket.title }}</h2>
          <div class="ticket-meta mt-2">
            <span class="badge badge-{{ ticket.status | lowercase }}">{{ ticket.status }}</span>
            <span class="badge badge-{{ ticket.priority | lowercase }}">{{ ticket.priority }}</span>
            <span class="text-secondary ml-3">ID: #{{ ticket.id }}</span>
          </div>
        </div>
        <a routerLink="/tickets" class="btn btn-secondary">Back to List</a>
      </div>

      <div class="ticket-content">
        <div class="description-section">
          <h3>Description</h3>
          <p class="description-text">{{ ticket.description }}</p>
        </div>

        <div class="info-section">
          <div class="info-card glass-panel">
            <h4>Details</h4>
            <ul class="info-list">
              <li><strong>Created:</strong> {{ ticket.createdAt | date:'medium' }}</li>
              <li><strong>Last Updated:</strong> {{ ticket.updatedAt | date:'medium' }}</li>
              <li *ngIf="ticket.user.name"><strong>Reported By:</strong> {{ ticket.user.name }}</li>
              <li *ngIf="ticket.assignedTo?.name"><strong>Assigned To:</strong> {{ ticket.assignedTo?.name }}</li>
            </ul>
            
            <!-- Admin Actions -->
            <div *ngIf="isSoporte" class="mt-4 pt-3 border-top">
              <h4>Update Status</h4>
              <form [formGroup]="statusForm" (ngSubmit)="updateStatus()" class="d-flex gap-2 mt-2">
                <select class="form-control" formControlName="status">
                  <option value="OPEN">Open</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="RESOLVED">Resolved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
                <button type="submit" class="btn btn-primary" [disabled]="statusForm.invalid || isUpdating || statusForm.value.status === ticket.status">
                  Update
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <div *ngIf="isLoading" class="text-center py-5">
      <p>Loading ticket details...</p>
    </div>
  `,
  styles: [`
    .detail-panel { padding: 2rem; }
    .border-bottom { border-bottom: 1px solid var(--glass-border); }
    .border-top { border-top: 1px solid var(--glass-border); }
    .pb-3 { padding-bottom: 1rem; }
    .pt-3 { padding-top: 1rem; }
    .ml-3 { margin-left: 1rem; }
    
    .ticket-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    
    .ticket-content {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 2rem;
      margin-top: 2rem;
    }
    
    .description-text {
      color: var(--text-secondary);
      line-height: 1.6;
      background: rgba(0,0,0,0.15);
      padding: 1.5rem;
      border-radius: 8px;
      margin-top: 1rem;
      white-space: pre-wrap;
    }
    
    .info-card {
      padding: 1.5rem;
      background: rgba(15, 23, 42, 0.4);
    }
    
    .info-list {
      list-style: none;
      padding: 0;
      margin-top: 1rem;
    }
    
    .info-list li {
      margin-bottom: 0.75rem;
      color: var(--text-secondary);
    }
    .info-list strong {
      color: var(--text-primary);
    }
    
    @media (max-width: 768px) {
      .ticket-content { grid-template-columns: 1fr; }
    }
  `]
})
export class TicketDetailComponent implements OnInit {
  ticket: Ticket | null = null;
  isLoading = true;
  isUpdating = false;
  statusForm: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private ticketService: TicketService,
    public authService: AuthService,
    private fb: FormBuilder
  ) {
    this.statusForm = this.fb.group({
      status: ['', Validators.required]
    });
  }

  get isSoporte(): boolean {
    return this.authService.isSoporte();
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    // For mock purposes, just getting all and finding it
    // In real app, we'd have a getTicketById
    if (id) {
      this.ticketService.getTickets().subscribe(tickets => {
        const found = tickets.find(t => t.id === id);
        if (found) {
          this.ticket = found;
          this.statusForm.patchValue({ status: found.status });
        } else {
          // If not found (like newly created one), mock it
          this.ticket = {
            id,
            title: 'Mock Ticket ' + id,
            description: 'This is a mocked ticket that was created locally.',
            status: 'OPEN',
            priority: 'MEDIUM',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            user: { name: 'Current User' }
          };
          this.statusForm.patchValue({ status: 'OPEN' });
        }
        this.isLoading = false;
      });
    }
  }

  updateStatus() {
    if (this.statusForm.valid && this.ticket) {
      this.isUpdating = true;
      this.ticketService.updateTicketStatus(this.ticket.id, this.statusForm.value).subscribe({
        next: (updated) => {
          this.ticket = updated;
          this.statusForm.patchValue({ status: updated.status });
          this.isUpdating = false;
        },
        error: (err) => {
          console.error(err);
          this.isUpdating = false;
        }
      });
    }
  }
}
