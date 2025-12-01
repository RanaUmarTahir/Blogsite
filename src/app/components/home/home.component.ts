import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogsComponent } from '../blogs/blogs.component';
import { fadeSlideInOut } from '../../animations';

@Component({
  selector: 'app-home',
  imports: [RouterLink, CommonModule, BlogsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
  animations: [fadeSlideInOut],
})
export class HomeComponent implements OnInit {
  isAuthenticated = false;

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    this.isAuthenticated = !!token;
  }
}
