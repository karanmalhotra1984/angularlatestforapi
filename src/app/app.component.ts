import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  template: `
    <h1>My Angular App</h1>
    <nav>
      <a routerLink="">Home</a> |
      <a routerLink="about">About</a> |
      <a routerLink="contact">Contact</a>
      <a routerLink="/users">Users</a>
    </nav>
    <router-outlet></router-outlet>
  `,
  standalone: true,
  imports: [RouterModule]
})
export class AppComponent {}
