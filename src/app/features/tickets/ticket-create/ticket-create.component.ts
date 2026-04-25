import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { TicketService } from '../../../core/services/ticket.service';

@Component({
  selector: 'app-ticket-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  template: `
    <div class="glass-panel form-panel">
      <div class="d-flex justify-between align-center mb-4">
        <h2>Create New Ticket</h2>
        <a routerLink="/tickets" class="btn btn-secondary">Cancel</a>
      </div>

      <form [formGroup]="ticketForm" (ngSubmit)="onSubmit()">
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" class="form-control" formControlName="title" placeholder="Brief summary of the issue">
        </div>
        
        <div class="form-group">
          <label class="form-label">Priority</label>
          <select class="form-control" formControlName="priority">
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>
        </div>
        
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-control" formControlName="description" rows="5" placeholder="Detailed description of your problem..."></textarea>
        </div>
        
        <button type="submit" class="btn btn-primary mt-4" [disabled]="ticketForm.invalid || isSubmitting">
          {{ isSubmitting ? 'Submitting...' : 'Submit Ticket' }}
        </button>
      </form>
    </div>
  `,
  styles: [`
    .form-panel {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }
    textarea.form-control {
      resize: vertical;
      min-height: 120px;
    }
  `]
})
export class TicketCreateComponent {
  ticketForm: FormGroup;
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private ticketService: TicketService,
    private router: Router
  ) {
    this.ticketForm = this.fb.group({
      title: ['', Validators.required],
      priority: ['LOW', Validators.required],
      description: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.ticketForm.valid) {
      this.isSubmitting = true;
      this.ticketService.createTicket(this.ticketForm.value).subscribe({
        next: () => {
          this.router.navigate(['/tickets']);
        },
        error: (err) => {
          console.error(err);
          this.isSubmitting = false;
        }
      });
    }
  }
}
