import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../../service/auth/auth.service';
import { Router } from '@angular/router';
import { fadeSlideInOut } from '../../animations';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  animations: [fadeSlideInOut],
})
export class LoginComponent implements OnInit {
  constructor(
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {}
  loginForm!: FormGroup;
  ngOnInit() {
    this.loginForm = this.fb.group({
      email: [''],
      password: [''],
    });
  }

  onSubmit() {
    if (this.loginForm.invalid) return;

    const { email, password } = this.loginForm.value;
    console.log('Email,', email);
    console.log('Password:', password);
    this.authService.login(email, password).subscribe({
      next: (res) => {
        console.log('Login successful:', res); // Log the response to debug
        localStorage.setItem('token', res.token);

        this.router.navigate(['/home']);
      },
      error: (err) => {
        console.error('Login error:', err); // Log the error to debug
        alert(err.error.message);
      },
    });
  }
}

