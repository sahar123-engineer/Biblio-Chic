import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookCardComponent } from '../book-card/book-card.component';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { BorrowingService, BorrowRecord } from '../../services/borrowing.service';

@Component({
  selector: 'app-borrowed-books',
  standalone: true,
  imports: [CommonModule, RouterLink, BookCardComponent],
  templateUrl: './borrowed-books.component.html',
  styleUrls: ['./borrowed-books.component.css']
})
export class BorrowedBooksComponent implements OnInit {
  borrowedBooks: Book[] = [];
  borrowRecords: BorrowRecord[] = [];
  allBooks: Book[] = [];
  isLoading: boolean = true;

  constructor(
    private bookService: BookService,
    private borrowingService: BorrowingService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  /**
   * Charge les livres empruntés
   */
  private loadBooks(): void {
    this.bookService.getBooks().subscribe(books => {
      this.allBooks = books;
      this.borrowedBooks = books.filter(b => b.borrowed);
      this.borrowRecords = this.borrowingService.getActiveBorrows();
      this.isLoading = false;
    });
  }

  /**
   * Supprime un livre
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
    const book = this.allBooks.find(b => b.id === event.bookId);
    if (book && book.borrowed) {
      this.bookService.returnBook(event.bookId).subscribe(() => {
        this.borrowingService.markAsReturned(event.bookId);
        this.loadBooks();
      });
    }
  }

  /**
   * Calcule le nombre de jours restants
   */
  getDaysRemaining(returnDate: string): number {
    return this.borrowingService.getDaysRemaining(returnDate);
  }

  /**
   * Détermine la couleur du badge en fonction des jours restants
   */
  getStatusColor(returnDate: string): string {
    const days = this.getDaysRemaining(returnDate);
    if (days > 7) return 'text-green-600';
    if (days > 0) return 'text-orange-600';
    return 'text-red-600';
  }

  /**
   * Récupère les emprunts en retard
   */
  getOverdueCount(): number {
    return this.borrowingService.getOverdueBorrows().length;
  }
}
