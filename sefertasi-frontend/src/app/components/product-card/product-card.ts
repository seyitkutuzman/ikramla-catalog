import { Component, Input } from '@angular/core';
import { Product } from '../../models/product';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../environments/environments';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.html',
  styleUrls: ['./product-card.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor() { }

  formatPrice(price: number): string {
    return price.toFixed(2).replace('.', ',');
  }

  getImageUrl(path: string): string {
  // Eğer path zaten tam bir URL ise (ör. http… ile başlıyorsa) olduğu gibi döndür
  if (/^https?:\/\//.test(path)) {
    return path;
  }
  // Aksi halde backend’in apiUrl’ini başa ekleyin
  return `${environment.apiUrl}${path}`;
  }



  onImageError(event: any): void {
    event.target.src = '/assets/placeholder.jpg';
  }
}
