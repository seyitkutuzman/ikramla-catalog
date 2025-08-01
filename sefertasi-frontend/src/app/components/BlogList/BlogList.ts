// src/app/components/blog-list/blog-list.component.ts
import { Component, OnInit } from '@angular/core';
import { BlogService } from '../../services/BlogService';
import { BlogPost } from '../../models/BlogPost';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environments';


@Component({
  selector: 'app-blog-list',
  templateUrl: './blog-list.component.html',
  styleUrls: ['./blog-list.component.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterModule],
})
export class BlogListComponent implements OnInit {
  blogs: BlogPost[] = [];

  constructor(private blogService: BlogService) { }

  ngOnInit(): void {
    this.blogService.getBlogs().subscribe(data => this.blogs = data);
  }

    getImageUrl(path: string): string {
      // Eğer path zaten tam bir URL ise (ör. http… ile başlıyorsa) olduğu gibi döndür
      if (/^https?:\/\//.test(path)) {
        return path;
      }
      // Aksi halde backend’in apiUrl’ini başa ekleyin
      return `${environment.apiUrl}${path}`;
    }
}
