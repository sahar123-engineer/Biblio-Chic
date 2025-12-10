import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private favoriteIds = new BehaviorSubject<number[]>(this.loadFavoritesFromStorage());
  public favorites$ = this.favoriteIds.asObservable();

  constructor() {}

  /**
   * Charge les favoris depuis le localStorage
   */
  private loadFavoritesFromStorage(): number[] {
    const stored = localStorage.getItem('bookFavorites');
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Sauvegarde les favoris dans le localStorage
   */
  private saveFavoritesToStorage(): void {
    localStorage.setItem('bookFavorites', JSON.stringify(this.favoriteIds.getValue()));
  }

  /**
   * Récupère les IDs des favoris
   */
  getFavoriteIds(): number[] {
    return this.favoriteIds.getValue();
  }

  /**
   * Ajoute un livre aux favoris
   */
  addFavorite(bookId: number): void {
    const current = this.favoriteIds.getValue();
    if (!current.includes(bookId)) {
      this.favoriteIds.next([...current, bookId]);
      this.saveFavoritesToStorage();
    }
  }

  /**
   * Supprime un livre des favoris
   */
  removeFavorite(bookId: number): void {
    const current = this.favoriteIds.getValue();
    this.favoriteIds.next(current.filter(id => id !== bookId));
    this.saveFavoritesToStorage();
  }

  /**
   * Vérifie si un livre est en favori
   */
  isFavorite(bookId: number): boolean {
    return this.favoriteIds.getValue().includes(bookId);
  }

  /**
   * Bascule l'état favori d'un livre
   */
  toggleFavorite(bookId: number): void {
    if (this.isFavorite(bookId)) {
      this.removeFavorite(bookId);
    } else {
      this.addFavorite(bookId);
    }
  }

  /**
   * Récupère le nombre de favoris
   */
  getFavoriteCount(): number {
    return this.favoriteIds.getValue().length;
  }
}
