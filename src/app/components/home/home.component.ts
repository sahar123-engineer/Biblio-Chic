import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  popularBooks: Book[] = [];
  recentBooks: Book[] = [];
  totalBooks: number = 0;
  borrowedBooksCount: number = 0;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadData();
  }

  /**
   * Charge les données pour la page d'accueil
   */
  private loadData(): void {
    this.bookService.getBooks().subscribe(books => {
      this.totalBooks = books.length;
      this.popularBooks = books.filter(b => b.popularity >= 7).slice(0, 6);
      this.recentBooks = books.slice(-6).reverse();
      this.borrowedBooksCount = books.filter(b => b.borrowed).length;
    });
  }

  /**
   * Calcule le nombre d'étoiles pour l'affichage
   */
  getStars(rating: number): string {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '½';
    }
    return stars;
  }
}
