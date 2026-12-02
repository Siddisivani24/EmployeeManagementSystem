import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Department, Employee } from '../models/employee.model';
import { EmployeeService } from '../services/employee.service';

@Component({ standalone: true, imports: [CommonModule, RouterLink], template: `
  <section class="page-heading"><div><div class="eyebrow">OVERVIEW</div><h1>Good morning, Admin <span class="wave">✦</span></h1><p class="muted">Here’s what’s happening across your organisation today.</p></div><a class="btn btn-primary" routerLink="/employees/add">＋ Add employee</a></section>
  <div *ngIf="error" class="alert alert-error">{{error}}</div>
  <section class="stat-grid">
    <article class="stat-card"><div class="stat-top"><span>Total employees</span><span class="stat-icon purple">♙</span></div><strong>{{employees.length}}</strong><small><i class="positive">●</i> People in your organisation</small></article>
    <article class="stat-card"><div class="stat-top"><span>Departments</span><span class="stat-icon blue">▤</span></div><strong>{{departments.length}}</strong><small>Across all business units</small></article>
    <article class="stat-card"><div class="stat-top"><span>Average salary</span><span class="stat-icon green">₹</span></div><strong>{{averageSalary | currency:'INR':'symbol':'1.0-0'}}</strong><small>Based on current employee records</small></article>
    <article class="stat-card"><div class="stat-top"><span>Recently joined</span><span class="stat-icon amber">✧</span></div><strong>{{recentCount}}</strong><small>Joined in the last 30 days</small></article>
  </section>
  <section class="dashboard-grid">
    <article class="panel"><div class="panel-heading"><div><h2>Recent employees</h2><p class="muted">Your latest team members</p></div><a class="text-link" routerLink="/employees">View all →</a></div>
      <div *ngIf="loading" class="empty-state">Loading employees…</div>
      <div class="table-wrap" *ngIf="!loading"><table><thead><tr><th>EMPLOYEE</th><th>DEPARTMENT</th><th>JOB TITLE</th><th>JOINED</th></tr></thead><tbody><tr *ngFor="let e of recentEmployees"><td><div class="person-cell"><span class="avatar" [ngClass]="avatarClass(e.id)">{{initials(e)}}</span><span><b>{{e.firstName}} {{e.lastName}}</b><small>{{e.email}}</small></span></div></td><td>{{e.departmentName || '—'}}</td><td>{{e.jobTitle}}</td><td>{{e.dateOfJoining | date:'dd MMM yyyy'}}</td></tr><tr *ngIf="!recentEmployees.length"><td colspan="4" class="empty-state">No employee records yet.</td></tr></tbody></table></div>
    </article>
    <article class="panel department-panel"><div class="panel-heading"><div><h2>Departments</h2><p class="muted">Team distribution</p></div><a class="text-link" routerLink="/departments">View all →</a></div><div class="department-row" *ngFor="let d of departments; let i=index"><div class="dept-symbol" [ngClass]="'dept-'+(i%4)">{{d.name.charAt(0)}}</div><div class="dept-info"><b>{{d.name}}</b><small>{{departmentCount(d.id)}} employees</small></div><div class="mini-track"><span [style.width.%]="departmentPercent(d.id)"></span></div></div><div *ngIf="!departments.length" class="empty-state">No departments available.</div></article>
  </section>
  <section class="welcome-strip"><div><span class="strip-kicker">PEOPLE FIRST</span><h2>Great teams start with great people.</h2><p>Keep employee information organised and your team connected.</p></div><div class="strip-art">✳</div></section>
  ` })
export class DashboardComponent implements OnInit {
  private service = inject(EmployeeService); employees: Employee[]=[]; departments: Department[]=[]; loading=true; error='';
  ngOnInit(){ this.service.getEmployees().subscribe({next:x=>{this.employees=x;this.loading=false;},error:()=>{this.loading=false;this.error='Could not load employees. Make sure the .NET API is running.';}}); this.service.getDepartments().subscribe({next:x=>this.departments=x,error:()=>this.error='Could not load departments. Check the API connection.'}); }
  get recentEmployees(){return [...this.employees].sort((a,b)=>new Date(b.dateOfJoining).getTime()-new Date(a.dateOfJoining).getTime()).slice(0,5)}
  get averageSalary(){return this.employees.length?this.employees.reduce((s,e)=>s+e.salary,0)/this.employees.length:0}
  get recentCount(){const cutoff=new Date();cutoff.setDate(cutoff.getDate()-30);return this.employees.filter(e=>new Date(e.dateOfJoining)>=cutoff).length}
  departmentCount(id:number){return this.employees.filter(e=>e.departmentId===id).length}
  departmentPercent(id:number){return this.employees.length?this.departmentCount(id)/this.employees.length*100:0}
  initials(e:Employee){return (e.firstName[0]+e.lastName[0]).toUpperCase()}
  avatarClass(id:number){return ['avatar-purple','avatar-blue','avatar-green','avatar-orange'][id%4]}
}
