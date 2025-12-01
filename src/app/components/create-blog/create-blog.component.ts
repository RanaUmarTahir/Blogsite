import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { BlogService } from '../../../service/blog/blog.service';
import { CommonModule } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';
import { fadeSlideInOut } from '../../animations';

@Component({
  selector: 'app-create-blog',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-blog.component.html',
  styleUrl: './create-blog.component.css',
  animations: [fadeSlideInOut],
})
export class CreateBlogComponent {
  errorMessage: string | null = null;
  blogForm: FormGroup;
  constructor(
    private fb: FormBuilder,
    private blogService: BlogService,
    private router: Router
  ) {
    this.blogForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required],
      image: [null],
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      const validTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!validTypes.includes(file.type)) {
        this.errorMessage = 'Please upload a valid image file (JPG, PNG)';
        return;
      }
      this.blogForm.patchValue({ image: file });
    }
  }

  onSubmit() {
    if (this.blogForm.invalid) return;

    const formData = new FormData();
    formData.append('title', this.blogForm.value.title);
    formData.append('content', this.blogForm.value.content);
    if (this.blogForm.value.image) {
      formData.append('image', this.blogForm.value.image);
    }

    this.blogService.createBlog(formData).subscribe({
      next: (res) => {
        alert('Blog Created');
        console.log('Blog created', res);
        this.router.navigate(['']);
      },
      error: (err) => {
        console.error('Error creating blog:', err);
      },
    });
  }
}
