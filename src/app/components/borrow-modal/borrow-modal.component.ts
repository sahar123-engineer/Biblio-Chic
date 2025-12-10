import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface BorrowerInfo {
  name: string;
  email: string;
  phone: string;
}

@Component({
  selector: 'app-borrow-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './borrow-modal.component.html',
  styleUrls: ['./borrow-modal.component.css']
})
export class BorrowModalComponent {
  @Output() confirm = new EventEmitter<BorrowerInfo>();
  @Output() cancel = new EventEmitter<void>();

  borrower: BorrowerInfo = {
    name: '',
    email: '',
    phone: ''
  };

  isVisible: boolean = false;

  /**
   * Affiche le modal
   */
  show(): void {
    this.isVisible = true;
    this.resetForm();
  }

  /**
   * Cache le modal
   */
  hide(): void {
    this.isVisible = false;
  }

  /**
   * Réinitialise le formulaire
   */
  resetForm(): void {
    this.borrower = {
      name: '',
      email: '',
      phone: ''
    };
  }

  /**
   * Confirme l'emprunt
   */
  onConfirm(): void {
    if (this.isFormValid()) {
      this.confirm.emit({ ...this.borrower });
      this.hide();
    }
  }

  /**
   * Annule l'emprunt
   */
  onCancel(): void {
    this.cancel.emit();
    this.hide();
  }

  /**
   * Vérifie si le formulaire est valide
   */
  isFormValid(): boolean {
    return this.borrower.name.trim() !== '' && 
           this.borrower.email.trim() !== '' && 
           this.borrower.phone.trim() !== '';
  }
}
