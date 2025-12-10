import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe personnalisé pour afficher l'état d'un emprunt
 */
@Pipe({
  name: 'borrowStatus',
  standalone: true
})
export class BorrowStatusPipe implements PipeTransform {
  transform(borrowed: boolean): string {
    return borrowed ? 'Emprunté' : 'Disponible';
  }
}
