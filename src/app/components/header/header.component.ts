import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../service/auth/auth.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  constructor(public authService: AuthService) {}
  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
  logout() {
    confirm('Are you sure you want to LOGOUT?');
    this.authService.logout();
  }
}
