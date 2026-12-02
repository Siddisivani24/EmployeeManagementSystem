import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" routerLink="/dashboard"><span class="brand-icon">P</span><span>people<span class="brand-light">desk</span><small>WORKFORCE PLATFORM</small></span></a>
        <div class="nav-label">WORKSPACE</div>
        <nav>
          <a routerLink="/dashboard" routerLinkActive="active"><span class="nav-icon">▦</span> Dashboard</a>
          <a routerLink="/employees" routerLinkActive="active"><span class="nav-icon">♙</span> Employees</a>
          <a routerLink="/departments" routerLinkActive="active"><span class="nav-icon">▤</span> Departments</a>
        </nav>
        <div class="sidebar-bottom"><div class="help-card"><div class="help-mark">?</div><b>Need a hand?</b><p>Keep your people operations running smoothly.</p></div><div class="profile-mini"><div class="avatar avatar-purple">A</div><div><b>Admin User</b><small>Administrator</small></div><span class="more">···</span></div></div>
      </aside>
      <main class="main-area">
        <header class="topbar"><div class="breadcrumb">Workspace <span>/</span> <b>People overview</b></div><div class="top-actions"><span class="today">● &nbsp; Workspace active</span><button class="icon-button" aria-label="Notifications">♧</button><div class="avatar avatar-purple">A</div></div></header>
        <div class="content"><router-outlet /></div>
        <footer class="app-footer">© 2026 PeopleDesk <span>Made for better people operations</span></footer>
      </main>
    </div>
  `
})
export class AppComponent {}
