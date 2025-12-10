import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../models/book.model';

/**
 * Pipe pour filtrer les livres par terme de recherche (titre ou auteur)
 */
@Pipe({
  name: 'searchBooks',
  standalone: true
})
export class SearchBooksPipe implements PipeTransform {
  transform(books: Book[], searchTerm: string): Book[] {
    if (!searchTerm || !books) {
      return books;
    }
    const lowerTerm = searchTerm.toLowerCase();
    return books.filter(book =>
      book.title.toLowerCase().includes(lowerTerm) ||
      book.author.toLowerCase().includes(lowerTerm)
    );
  }
}
