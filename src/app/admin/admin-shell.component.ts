import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-admin-shell',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="admin-shell">
      <h2>Admin Interface</h2>
      <nav class="admin-nav">
        <a routerLink="/admin/books" routerLinkActive="active">Manage Books</a>
        <a routerLink="/admin/categories" routerLinkActive="active">Manage Categories</a>
        <a routerLink="/admin/orders" routerLinkActive="active">Manage Orders</a>
        <a routerLink="/admin/users" routerLinkActive="active">Manage Users</a>
      </nav>

      <div class="admin-dashboard">
        <div class="tile">
          <h4>Weekly Sale</h4>

          <div class="chart">
            <div class="bar" style="--h:72%"><span>Mon</span></div>
            <div class="bar" style="--h:46%"><span>Tue</span></div>
            <div class="bar" style="--h:80%"><span>Wed</span></div>
            <div class="bar" style="--h:58%"><span>Thu</span></div>
            <div class="bar" style="--h:66%"><span>Fri</span></div>
            <div class="bar" style="--h:92%"><span>Sat</span></div>
            <div class="bar" style="--h:61%"><span>Sun</span></div>
          </div>

          <div class="chart-legend">
            <div><span class="dot" style="background:#7c3aed"></span> Orders</div>
            <div class="muted">(static for demo)</div>
          </div>
        </div>

        <div class="tile">
          <h4>Orders</h4>
          <p class="muted">Go to <a routerLink="/admin/orders">Manage Orders</a> to update status.</p>
        </div>
        <div class="tile">
          <h4>Books</h4>
          <p class="muted">Go to <a routerLink="/admin/books">Manage Books</a> to add/edit/delete.</p>
        </div>
      </div>

      <div class="admin-hint" *ngIf="!authService.isAdmin()">
        <p class="muted">Admin access required. Log in as an admin to use these screens.</p>
      </div>

      <div class="admin-actions">
        <router-outlet />
      </div>
    </div>
  `,
  styles: [
    `
    .admin-shell { padding: 1.25rem; }
    .admin-nav { display: flex; gap: 1rem; flex-wrap: wrap; margin: 1rem 0; }
    .admin-nav a { text-decoration: none; padding: .6rem 1rem; border-radius: 10px; background: rgba(255,255,255,.25); color: #000; }
    .admin-nav a.active { background: rgba(255,255,255,.6); font-weight: 700; }
    .admin-actions { margin-top: 1rem; }
    .admin-hint{ margin: .75rem 0; }
    .muted{ opacity: .85; }

    .admin-dashboard{ display:grid; grid-template-columns: repeat(auto-fit,minmax(240px,1fr)); gap:1rem; }
    .tile{ background: rgba(255,255,255,.25); border: 1px solid rgba(0,0,0,.06); border-radius: 14px; padding: 1rem; }

    .chart{ display:flex; align-items:flex-end; gap: .5rem; height: 160px; padding: .5rem 0; }
    .bar{ flex:1; min-width: 18px; height: var(--h); background: rgba(124,58,237,.35); border: 1px solid rgba(124,58,237,.55); border-radius: 10px 10px 6px 6px; position:relative; }
    .bar span{ position:absolute; bottom:-22px; left:50%; transform:translateX(-50%); font-size:12px; opacity:.8; }

    .chart-legend{ display:flex; gap:.75rem; align-items:center; margin-top:.25rem; font-size:13px; }
    .dot{ width:10px; height:10px; border-radius:50%; display:inline-block; }
  `
  ]
})
export class AdminShellComponent {
  authService = inject(AuthService);

}


