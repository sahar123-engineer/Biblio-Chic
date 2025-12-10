import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface BorrowRecord {
  bookId: number;
  bookTitle: string;
  borrowDate: string;
  returnDate: string;
  returned: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class BorrowingService {
  private borrowRecords = new BehaviorSubject<BorrowRecord[]>(this.loadRecordsFromStorage());
  public records$ = this.borrowRecords.asObservable();

  constructor() {}

  /**
   * Charge les enregistrements d'emprunts depuis le localStorage
   */
  private loadRecordsFromStorage(): BorrowRecord[] {
    const stored = localStorage.getItem('borrowRecords');
    return stored ? JSON.parse(stored) : [];
  }

  /**
   * Sauvegarde les enregistrements d'emprunts dans le localStorage
   */
  private saveRecordsToStorage(): void {
    localStorage.setItem('borrowRecords', JSON.stringify(this.borrowRecords.getValue()));
  }

  /**
   * Ajoute un enregistrement d'emprunt
   */
  addBorrowRecord(bookId: number, bookTitle: string, borrowDate: string, returnDate: string): void {
    const records = this.borrowRecords.getValue();
    const record: BorrowRecord = {
      bookId,
      bookTitle,
      borrowDate,
      returnDate,
      returned: false
    };
    this.borrowRecords.next([...records, record]);
    this.saveRecordsToStorage();
  }

  /**
   * Marque un emprunt comme retourné
   */
  markAsReturned(bookId: number): void {
    const records = this.borrowRecords.getValue();
    const updated = records.map(record =>
      record.bookId === bookId ? { ...record, returned: true } : record
    );
    this.borrowRecords.next(updated);
    this.saveRecordsToStorage();
  }

  /**
   * Récupère les emprunts en cours
   */
  getActiveBorrows(): BorrowRecord[] {
    return this.borrowRecords.getValue().filter(r => !r.returned);
  }

  /**
   * Récupère l'historique complet
   */
  getHistory(): BorrowRecord[] {
    return this.borrowRecords.getValue();
  }

  /**
   * Récupère les emprunts en retard
   */
  getOverdueBorrows(): BorrowRecord[] {
    const today = new Date();
    return this.getActiveBorrows().filter(record => {
      const returnDate = new Date(record.returnDate);
      return returnDate < today;
    });
  }

  /**
   * Calcule les jours restants pour un emprunt
   */
  getDaysRemaining(returnDate: string): number {
    const today = new Date();
    const return_date = new Date(returnDate);
    const diff = return_date.getTime() - today.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  }
}
