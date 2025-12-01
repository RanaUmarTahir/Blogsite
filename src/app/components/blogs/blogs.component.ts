import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { BlogService } from '../../../service/blog/blog.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../service/auth/auth.service';
import { SocketService } from '../../../service/socket/socket.service';
import { fadeSlideInOut } from '../../animations';

@Component({
  selector: 'app-blogs',
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.css',
  animations: [fadeSlideInOut],
})
export class BlogsComponent implements OnInit {
  blogs: any = [];
  reactions: { [key: number]: any } = {};
  blogReactions: { [blogId: number]: boolean } = {};
  cReactions: { [commentId: number]: boolean } = {};
  likedBlogs: any = [];
  replyText: { [key: number]: string } = {};
  replyInput: { [key: number]: boolean } = {};
  comments: { [key: number]: any[] } = {};
  commentText: { [key: number]: string } = {};
  commentReactions: { [key: number]: { likes: number } } = {};
  expandedComments: { [blogId: number]: boolean } = {};

  constructor(
    private blogService: BlogService,
    private http: HttpClient,
    private authService: AuthService,
    private socketService: SocketService
  ) {}

  ngOnInit(): void {
    this.loadBlogs();
    this.loadInitialReactions();
    this.setupSocketListeners();
  }

  setupSocketListeners(): void {
    this.socketService.listen('blogReactionUpdated').subscribe((data: any) => {
      console.log('Received blog reaction event:', data);
      const blogId = data.blogId;
    this.reactions = {
      ...this.reactions,
      [blogId]: { likes: data.count },
    };
    });

    this.socketService
      .listen('commentReactionUpdated')
      .subscribe((data: any) => {
        console.log('Received blog reaction event:', data);
        const commentId = data.commentId;
        if (commentId in this.commentReactions) {
          this.commentReactions[commentId].likes = data.count;
        }
      });
    this.socketService.listen('newBlog').subscribe((newBlog: any) => {
      this.blogs.unshift(newBlog);
      this.getReactions(newBlog.id);
      this.getComments(newBlog.id);
    });

    this.socketService.listen('newComment').subscribe((data: any) => {
      const { blogId, comment } = data;

      if (!this.comments[blogId]) { this.comments[blogId] = []; }
       this.comments[blogId].unshift(comment);
      this.getComments(blogId);
    });
  }
  
  loadBlogs() {
    this.blogService.getBlogs().subscribe({
      next: (data) => {
        this.blogs = data;
        data.forEach((blog) => {
          this.getReactions(blog.id);
          this.getComments(blog.id);
        });
        console.log('Blogs loaded:', data);
      },
      error: (error) => {
        console.error('Error fetching blogs', error);
      },
    });
  }

  getReactions(blog_id: number) {
    this.http
      .get<any>(`http://localhost:5000/api/reactions/${blog_id}/count`)
      .subscribe((data) => {
        this.reactions[blog_id] = { likes: data.likes };
      });
  }

  getComments(blog_id: number) {
    this.http
      .get<any[]>(`http://localhost:5000/api/comments/${blog_id}/comments`)
      .subscribe((flatComments) => {
        const commentMap: any = {};
        const topLevelComments: any[] = [];
        flatComments.forEach((comment) => {
          comment.replies = [];
          commentMap[comment.id] = comment;
        });

        flatComments.forEach((comment) => {
          if (comment.parent_comment_id) {
            const parent = commentMap[comment.parent_comment_id];
            if (parent) {
              parent.replies.push(comment);
            }
          } else {
            topLevelComments.push(comment);
          }
        });

        this.comments[blog_id] = topLevelComments;
        topLevelComments.forEach((comment) => {
          this.getCommentReactions(comment.id);
        });
      });
  }
  toggleComments(blog_id: number): void {
  this.expandedComments[blog_id] =!this.expandedComments[blog_id]
}
  addComment(blog_id: number) {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`,
    });
    if (!token) {
      alert('User is not logged in.');
      console.error('User is not logged in, token missing.');
      return;
    }
    const text = this.commentText[blog_id];
    if (text && text.trim()) {
      this.http
        .post(
          `http://localhost:5000/api/comments/${blog_id}/comment`,
          {
            content: text,
          },
          { headers }
        )
        .subscribe(() => {
          this.getComments(blog_id);
          this.commentText[blog_id] = '';
        });
    }
  }
  showReplyInput(commentId: number): void {
    this.replyInput[commentId] = !this.replyInput[commentId];
  }

  addReply(commentId: number, blog_id: number): void {
    const content = this.replyText[commentId];
    if (!content) return;

    const reply = {
      content,
      blog_id,
      parentCommentId: commentId,
    };
    const headers = new HttpHeaders({
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    });
    this.http
      .post(`http://localhost:5000/api/comments/${blog_id}/comment`, reply, {
        headers,
      })
      .subscribe((newReply) => {
        const comment = this.comments[blog_id].find((c) => c.id === commentId);
        if (comment) {
          if (!comment.replies) {
            comment.replies = [];
          }
          comment.replies.push(newReply);
        }
        this.replyText[commentId] = '';
      });
  }

  toggleReaction(blog_id: number) {
    console.log('Blog ID:', blog_id);
    const token = localStorage.getItem('token');
    if (!token) {
      alert('User not logged in');
      return;
    }

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .patch(
        `http://localhost:5000/api/reactions/${blog_id}/toggle`,
        {},
        { headers }
      )
      .subscribe((res) => {
        this.blogReactions[blog_id] = !this.blogReactions[blog_id];
      });
  }

  loadInitialReactions() {
    const token = localStorage.getItem('token');
    if (!token) return;

    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .get<any[]>('http://localhost:5000/api/reactions/user', { headers })
      .subscribe({
        next: (likedBlogs) => {
          if (Array.isArray(likedBlogs)) {
            likedBlogs.forEach((reaction) => {
              this.blogReactions[reaction.blog_id] = true;
            });
          } else {
            console.error('Unexpected response:', likedBlogs);
          }
        },
        error: (err) => {
          console.error('Failed to load initial reactions:', err);
        },
      });
  }

  getCommentReactions(comment_id: number) {
    this.http
      .get<any>(
        `http://localhost:5000/api/commentReactions/${comment_id}/count`
      )
      .subscribe((data) => {
        console.log(data);
        if (data && data.likes !== undefined) {
          this.commentReactions[comment_id] = { likes: data.likes };
        }
      });
  }

  toggleCommentReaction(comment_id: number) {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please Login First');
      return;
    }
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    this.http
      .patch(
        `http://localhost:5000/api/commentReactions/${comment_id}/toggle`,
        {},
        { headers }
      )
      .subscribe({
        next: (res) => {
          console.log('Toggle comment reaction response:', res);
          this.getCommentReactions(comment_id);
          this.cReactions[comment_id] = !this.cReactions[comment_id];
        },
        error: (error) => {
          console.error('Error toggling comment reaction:', error);
        },
      });
  }
}
