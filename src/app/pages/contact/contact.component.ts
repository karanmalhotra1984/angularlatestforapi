import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {

  contact = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };

  successMessage = '';
  errorMessage = '';

  constructor(private http: HttpClient) {}

  submitContact() {
    this.http.post('https://localhost:7258/api/users', this.contact)
      .subscribe({
        next: () => {
          this.successMessage = 'Message sent successfully!';
          this.errorMessage = '';
        },
        error: () => {
          this.errorMessage = 'Something went wrong!';
          this.successMessage = '';
        }
      });
  }
}
