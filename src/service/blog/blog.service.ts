import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogService {
  constructor(private http: HttpClient) {}

  createBlog(data: FormData) {
    const token = localStorage.getItem('token');

    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });

    return this.http.post('http://localhost:5000/api/blogs/create', data, {
      headers,
    });
  }
  getBlogs(): Observable<any[]> {
    return this.http.get<any[]>('http://localhost:5000/api/blogs/blogsList');
  }
}
