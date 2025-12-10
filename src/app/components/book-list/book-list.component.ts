import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookCardComponent } from '../book-card/book-card.component';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BookCardComponent
  ],
  templateUrl: './book-list.component.html',
  styleUrls: ['./book-list.component.css']
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  filteredBooks: Book[] = [];
  
  // Filter properties
  searchTerm: string = '';
  selectedAuthor: string = '';
  selectedGenre: string = '';
  
  // Available options
  authors: string[] = [];
  genres: string[] = [];

  // Loading state
  isLoading: boolean = true;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  /**
   * Charge la liste des livres
   */
  private loadBooks(): void {
    this.bookService.getBooks().subscribe(books => {
      this.books = books;
      this.filteredBooks = books;
      this.authors = this.bookService.getUniqueAuthors();
      this.genres = this.bookService.getUniqueGenres();
      this.isLoading = false;
    });
  }

  /**
   * Filtre les livres basé sur les critères
   */
  applyFilters(): void {
    this.filteredBooks = this.books
      .filter(book => {
        // Filtre par auteur
        if (this.selectedAuthor && book.author !== this.selectedAuthor) {
          return false;
        }
        // Filtre par genre
        if (this.selectedGenre && book.genre !== this.selectedGenre) {
          return false;
        }
        // Filtre par recherche
        if (this.searchTerm) {
          const term = this.searchTerm.toLowerCase();
          return book.title.toLowerCase().includes(term) ||
                 book.author.toLowerCase().includes(term);
        }
        return true;
      });
  }

  /**
   * Réinitialise les filtres
   */
  resetFilters(): void {
    this.searchTerm = '';
    this.selectedAuthor = '';
    this.selectedGenre = '';
    this.filteredBooks = this.books;
  }

  /**
   * Gère la suppression d'un livre
   */
  deleteBook(bookId: number): void {
    this.bookService.deleteBook(bookId).subscribe(() => {
      this.loadBooks();
    });
  }

  /**
   * Gère l'emprunt/retour d'un livre
   */
  toggleBorrow(event: { bookId: number; borrowerInfo?: any }): void {
    const book = this.books.find(b => b.id === event.bookId);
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

  /**
   * Récupère le nombre de livres filtrés
   */
  getResultCount(): string {
    if (this.filteredBooks.length === this.books.length) {
      return `${this.books.length} livre${this.books.length > 1 ? 's' : ''}`;
    }
    return `${this.filteredBooks.length} / ${this.books.length} livre${this.books.length > 1 ? 's' : ''}`;
  }
}
