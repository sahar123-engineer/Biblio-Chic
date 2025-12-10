import { Pipe, PipeTransform } from '@angular/core';
import { Book } from '../models/book.model';

/**
 * Pipe pour filtrer les livres par auteur
 */
@Pipe({
  name: 'filterByAuthor',
  standalone: true
})
export class FilterByAuthorPipe implements PipeTransform {
  transform(books: Book[], author: string): Book[] {
    if (!author || !books) {
      return books;
    }
    return books.filter(book =>
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }
}
