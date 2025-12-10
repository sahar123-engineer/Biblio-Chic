import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap, catchError } from 'rxjs/operators';
import { Book } from '../models/book.model';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private apiUrl = 'http://localhost:3000/books';
  private booksSubject = new BehaviorSubject<Book[]>([]);
  public books$ = this.booksSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadBooks();
  }

  /**
   * Charge tous les livres depuis le serveur JSON
   */
  loadBooks(): void {
    this.http.get<Book[]>(this.apiUrl)
      .pipe(
        tap(books => this.booksSubject.next(books)),
        catchError(error => {
          console.error('Erreur lors du chargement des livres:', error);
          return [];
        })
      )
      .subscribe();
  }

  /**
   * Récupère tous les livres
   */
  getBooks(): Observable<Book[]> {
    return this.books$;
  }

  /**
   * Récupère un livre par son ID
   */
  getBookById(id: number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }

  /**
   * Ajoute un nouveau livre
   */
  addBook(book: Omit<Book, 'id'>): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book)
      .pipe(
        tap(() => this.loadBooks())
      );
  }

  /**
   * Modifie un livre existant
   */
  updateBook(id: number, book: Partial<Book>): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${id}`, book)
      .pipe(
        tap(() => this.loadBooks())
      );
  }

  /**
   * Supprime un livre
   */
  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        tap(() => this.loadBooks())
      );
  }

  /**
   * Filtre les livres par auteur
   */
  getBooksByAuthor(author: string): Book[] {
    const books = this.booksSubject.getValue();
    return books.filter(book => 
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  /**
   * Filtre les livres par genre
   */
  getBooksByGenre(genre: string): Book[] {
    const books = this.booksSubject.getValue();
    return books.filter(book => 
      book.genre.toLowerCase().includes(genre.toLowerCase())
    );
  }

  /**
   * Récupère les livres populaires (popularity >= 7)
   */
  getPopularBooks(): Book[] {
    const books = this.booksSubject.getValue();
    return books.filter(book => book.popularity >= 7);
  }

  /**
   * Récupère les livres empruntés
   */
  getBorrowedBooks(): Book[] {
    const books = this.booksSubject.getValue();
    return books.filter(book => book.borrowed);
  }

  /**
   * Récupère tous les auteurs uniques
   */
  getUniqueAuthors(): string[] {
    const books = this.booksSubject.getValue();
    return Array.from(new Set(books.map(b => b.author))).sort();
  }

  /**
   * Récupère tous les genres uniques
   */
  getUniqueGenres(): string[] {
    const books = this.booksSubject.getValue();
    return Array.from(new Set(books.map(b => b.genre))).sort();
  }

  /**
   * Marque un livre comme emprunté
   */
  borrowBook(id: number, borrowerInfo?: { name: string; email: string; phone: string }): Observable<Book> {
    const today = new Date().toISOString().split('T')[0];
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 14);
    
    const updateData: any = {
      borrowed: true,
      borrowDate: today,
      returnDate: returnDate.toISOString().split('T')[0]
    };

    if (borrowerInfo) {
      updateData.borrowerName = borrowerInfo.name;
      updateData.borrowerEmail = borrowerInfo.email;
      updateData.borrowerPhone = borrowerInfo.phone;
    }
    
    return this.http.patch<Book>(`${this.apiUrl}/${id}`, updateData).pipe(
      tap(() => this.loadBooks())
    );
  }

  /**
   * Retourne un livre emprunté
   */
  returnBook(id: number): Observable<Book> {
    return this.http.patch<Book>(`${this.apiUrl}/${id}`, {
      borrowed: false,
      borrowDate: null,
      returnDate: null,
      borrowerName: null,
      borrowerEmail: null,
      borrowerPhone: null
    }).pipe(
      tap(() => this.loadBooks())
    );
  }

  /**
   * Recherche les livres par titre ou auteur
   */
  searchBooks(term: string): Book[] {
    const books = this.booksSubject.getValue();
    const lowerTerm = term.toLowerCase();
    return books.filter(book => 
      book.title.toLowerCase().includes(lowerTerm) ||
      book.author.toLowerCase().includes(lowerTerm)
    );
  }
}
