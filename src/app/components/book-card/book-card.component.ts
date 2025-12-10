import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Book } from '../../models/book.model';
import { FavoritesService } from '../../services/favorites.service';
import { HighlightPopularDirective } from '../../directives/highlight-popular.directive';
import { HoverEffectDirective } from '../../directives/hover-effect.directive';
import { BorrowStatusPipe } from '../../pipes/borrow-status.pipe';
import { BorrowModalComponent, BorrowerInfo } from '../borrow-modal/borrow-modal.component';

@Component({
  selector: 'app-book-card',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HighlightPopularDirective,
    HoverEffectDirective,
    BorrowStatusPipe,
    BorrowModalComponent
  ],
  templateUrl: './book-card.component.html',
  styleUrls: ['./book-card.component.css']
})
export class BookCardComponent {
  @Input() book!: Book;
  @Output() delete = new EventEmitter<number>();
  @Output() borrow = new EventEmitter<{ bookId: number; borrowerInfo?: BorrowerInfo }>();
  @ViewChild(BorrowModalComponent) borrowModal!: BorrowModalComponent;

  isFavorite: boolean = false;
  imageLoaded: boolean = false;

  constructor(private favoritesService: FavoritesService) {}

  ngOnInit(): void {
    this.isFavorite = this.favoritesService.isFavorite(this.book.id!);
  }

  /**
   * Bascule l'état favori du livre
   */
  toggleFavorite(): void {
    this.favoritesService.toggleFavorite(this.book.id!);
    this.isFavorite = !this.isFavorite;
  }

  /**
   * Supprime le livre
   */
  onDelete(): void {
    if (confirm(`Êtes-vous sûr de vouloir supprimer "${this.book.title}" ?`)) {
      this.delete.emit(this.book.id!);
    }
  }

  /**
   * Emprunte ou retourne le livre
   */
  toggleBorrow(): void {
    if (this.book.borrowed) {
      // Si déjà emprunté, retourner directement
      this.borrow.emit({ bookId: this.book.id! });
    } else {
      // Si pas encore emprunté, afficher le modal
      this.borrowModal.show();
    }
  }

  /**
   * Gère la confirmation de l'emprunt depuis le modal
   */
  onBorrowConfirm(borrowerInfo: BorrowerInfo): void {
    this.borrow.emit({ bookId: this.book.id!, borrowerInfo });
  }

  /**
   * Appelé quand l'image est chargée
   */
  onImageLoad(): void {
    this.imageLoaded = true;
  }

  /**
   * Appelé en cas d'erreur de chargement d'image
   */
  onImageError(event: any): void {
    this.imageLoaded = true;
    event.target.src = 'https://via.placeholder.com/200x300?text=No+Image';
  }

  /**
   * Calcule le nombre d'étoiles pour l'affichage de la note
   */
  getStars(): string {
    const fullStars = Math.floor(this.book.rating);
    const hasHalfStar = this.book.rating % 1 !== 0;
    let stars = '⭐'.repeat(fullStars);
    if (hasHalfStar) {
      stars += '½';
    }
    return stars;
  }
}

