import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';
import { FavoritesService } from '../../services/favorites.service';
import { BorrowingService } from '../../services/borrowing.service';
import { HighlightPopularDirective } from '../../directives/highlight-popular.directive';
import { BorrowStatusPipe } from '../../pipes/borrow-status.pipe';

@Component({
  selector: 'app-book-detail',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HighlightPopularDirective,
    BorrowStatusPipe
  ],
  templateUrl: './book-detail.component.html',
  styleUrls: ['./book-detail.component.css']
})
export class BookDetailComponent implements OnInit {
  book: Book | null = null;
  isLoading: boolean = true;
  isFavorite: boolean = false;
  borrowDaysRemaining: number = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService,
    private favoritesService: FavoritesService,
    private borrowingService: BorrowingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadBook(parseInt(id));
    }
  }

  /**
   * Charge les détails du livre
   */
  private loadBook(id: number): void {
    this.bookService.getBookById(id).subscribe(
      book => {
        this.book = book;
        this.isFavorite = this.favoritesService.isFavorite(book.id!);
        if (book.borrowed && book.returnDate) {
          this.borrowDaysRemaining = this.borrowingService.getDaysRemaining(book.returnDate);
        }
        this.isLoading = false;
      },
      error => {
        console.error('Erreur lors du chargement du livre:', error);
        this.isLoading = false;
      }
    );
  }

  /**
   * Bascule l'état favori du livre
   */
  toggleFavorite(): void {
    if (this.book?.id) {
      this.favoritesService.toggleFavorite(this.book.id);
      this.isFavorite = !this.isFavorite;
    }
  }

  /**
   * Emprunte ou retourne le livre
   */
  toggleBorrow(): void {
    if (!this.book?.id) return;

    if (this.book.borrowed) {
      this.bookService.returnBook(this.book.id).subscribe(() => {
        this.borrowingService.markAsReturned(this.book!.id!);
        this.loadBook(this.book!.id!);
      });
    } else {
      this.bookService.borrowBook(this.book.id).subscribe(() => {
        if (this.book?.borrowDate && this.book?.returnDate) {
          this.borrowingService.addBorrowRecord(
            this.book.id!,
            this.book.title,
            this.book.borrowDate,
            this.book.returnDate
          );
        }
        this.loadBook(this.book!.id!);
      });
    }
  }

  /**
   * Supprime le livre et retourne à la liste
   */
  deleteBook(): void {
    if (!this.book?.id) return;

    if (confirm(`Êtes-vous sûr de vouloir supprimer "${this.book.title}" ?`)) {
      this.bookService.deleteBook(this.book.id).subscribe(() => {
        this.router.navigate(['/list']);
      });
    }
  }

  /**
   * Édite le livre
   */
  editBook(): void {
    if (this.book?.id) {
      this.router.navigate(['/edit', this.book.id]);
    }
  }

  /**
   * Calcule le nombre d'étoiles pour l'affichage
   */
  getStars(): string {
    if (!this.book) return '';
    const fullStars = Math.floor(this.book.rating);
    const hasHalfStar = this.book.rating % 1 !== 0;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '½';
    }
    return stars;
  }

  /**
   * Retourne la couleur du badge basée sur la popularité
   */
  getPopularityColor(): string {
    if (!this.book) return '';
    if (this.book.popularity >= 8) return 'bg-green-500';
    if (this.book.popularity >= 6) return 'bg-yellow-500';
    return 'bg-orange-500';
  }

  /**
   * Retourne la couleur du badge d'emprunt
   */
  getBorrowColor(): string {
    if (!this.borrowDaysRemaining) return '';
    if (this.borrowDaysRemaining > 7) return 'text-green-600';
    if (this.borrowDaysRemaining > 0) return 'text-orange-600';
    return 'text-red-600';
  }
}
