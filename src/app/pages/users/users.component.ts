import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3>Users</h3>
    <ul>
      <li *ngFor="let user of users">
        {{ user.id }} - {{ user.name }}
      </li>
    </ul>
  `
})
export class UsersComponent implements OnInit {
  users: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any[]>('https://localhost:7258/api/users')
      .subscribe({
        next: data => this.users = data,
        error: err => console.error('API error:', err)
      });
  }
}
