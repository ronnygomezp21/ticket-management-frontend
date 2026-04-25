import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models/user.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard-layout">
      <!-- Sidebar -->
      <aside class="glass-panel sidebar">
        <div class="sidebar-header">
          <h2>TicketApp</h2>
        </div>
        
        <div class="user-profile">
          <div class="avatar">{{ userInitials }}</div>
          <div class="user-info">
            <h4>{{ currentUser?.name }}</h4>
            <span class="role-badge">{{ currentUser?.profile?.name }}</span>
          </div>
        </div>
        
        <nav class="sidebar-nav">
          <a routerLink="/tickets" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}" class="nav-item">
            <span class="icon">📋</span> All Tickets
          </a>
          <a *ngIf="isCliente" routerLink="/tickets/create" routerLinkActive="active" class="nav-item">
            <span class="icon">➕</span> Create Ticket
          </a>
        </nav>
        
        <div class="sidebar-footer">
          <button (click)="logout()" class="btn btn-secondary w-100">
            <span class="icon">🚪</span> Logout
          </button>
        </div>
      </aside>
      
      <!-- Main Content -->
      <main class="main-content">
        <header class="top-header glass-panel">
          <div class="header-title">Dashboard</div>
          <div class="header-actions">
            <!-- Add future notifications etc. -->
          </div>
        </header>
        
        <div class="content-area">
          <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `,
  styles: [`
    .dashboard-layout {
      display: flex;
      height: 100vh;
      overflow: hidden;
    }
    .sidebar {
      width: 280px;
      margin: 1rem;
      border-radius: 16px;
      display: flex;
      flex-direction: column;
      padding: 1.5rem;
    }
    .sidebar-header {
      margin-bottom: 2rem;
      text-align: center;
    }
    .sidebar-header h2 {
      color: var(--accent-primary);
      margin: 0;
    }
    .user-profile {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem;
      background: rgba(15, 23, 42, 0.4);
      border-radius: 12px;
      margin-bottom: 2rem;
    }
    .avatar {
      width: 48px;
      height: 48px;
      background: linear-gradient(135deg, var(--accent-primary), var(--accent-secondary));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 1.2rem;
      color: white;
    }
    .user-info h4 {
      margin: 0 0 0.25rem 0;
      font-size: 1rem;
    }
    .role-badge {
      font-size: 0.75rem;
      background: rgba(59, 130, 246, 0.2);
      color: #60a5fa;
      padding: 0.2rem 0.5rem;
      border-radius: 4px;
    }
    .sidebar-nav {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .nav-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 1rem;
      color: var(--text-secondary);
      text-decoration: none;
      border-radius: 8px;
      transition: var(--transition);
      font-weight: 500;
    }
    .nav-item:hover, .nav-item.active {
      background: rgba(59, 130, 246, 0.1);
      color: var(--accent-primary);
    }
    .nav-item.active {
      border-left: 3px solid var(--accent-primary);
    }
    
    .main-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      padding: 1rem 1rem 1rem 0;
    }
    .top-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      margin-bottom: 1rem;
      border-radius: 16px;
    }
    .header-title {
      font-size: 1.5rem;
      font-weight: 600;
    }
    .content-area {
      flex: 1;
      overflow-y: auto;
      border-radius: 16px;
      padding-right: 0.5rem;
    }
    
    /* Custom Scrollbar for content area */
    .content-area::-webkit-scrollbar {
      width: 6px;
    }
    .content-area::-webkit-scrollbar-track {
      background: transparent;
    }
    .content-area::-webkit-scrollbar-thumb {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 3px;
    }
  `]
})
export class DashboardComponent {
  currentUser: User | null = null;

  constructor(private authService: AuthService, private router: Router) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  get isCliente(): boolean {
    return this.currentUser?.profile?.name === 'CLIENTE';
  }

  get userInitials(): string {
    if (!this.currentUser?.name) return 'U';
    const parts = this.currentUser.name.split(' ');
    if (parts.length > 1) {
      return parts[0][0].toUpperCase() + parts[1][0].toUpperCase();
    }
    return parts[0][0].toUpperCase();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
