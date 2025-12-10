import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookCardComponent } from '../book-card/book-card.component';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, RouterLink, BookCardComponent],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.css']
})
export class FavoritesComponent implements OnInit {
  favoriteBooks: Book[] = [];
  allBooks: Book[] = [];
  isLoading: boolean = true;

  constructor(
    private bookService: BookService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  /**
   * Charge les livres favoris
   */
  private loadBooks(): void {
    this.bookService.getBooks().subscribe(books => {
      this.allBooks = books;
      this.updateFavorites();
    });

    this.favoritesService.favorites$.subscribe(() => {
      this.updateFavorites();
    });
  }

  /**
   * Met à jour la liste des favoris
   */
  private updateFavorites(): void {
    const favoriteIds = this.favoritesService.getFavoriteIds();
    this.favoriteBooks = this.allBooks.filter(book => 
      favoriteIds.includes(book.id!)
    );
    this.isLoading = false;
  }

  /**
   * Supprime un livre
   */
  deleteBook(bookId: number): void {
    this.bookService.deleteBook(bookId).subscribe(() => {
      this.favoritesService.removeFavorite(bookId);
      this.loadBooks();
    });
  }

  /**
   * Gère l'emprunt/retour d'un livre
   */
  toggleBorrow(event: { bookId: number; borrowerInfo?: any }): void {
    const book = this.allBooks.find(b => b.id === event.bookId);
    if (book) {
      if (book.borrowed) {
        this.bookService.returnBook(event.bookId).subscribe(() => {
          this.loadBooks();
        });
      } else {
        this.bookService.borrowBook(event.bookId, event.borrowerInfo).subscribe(() => {
          this.loadBooks();
        });
      }
    }
  }
}
