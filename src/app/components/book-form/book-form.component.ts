import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Book } from '../../models/book.model';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent implements OnInit {
  bookForm!: FormGroup;
  isEditMode: boolean = false;
  isLoading: boolean = false;
  bookId: number | null = null;
  submitError: string = '';
  submitSuccess: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.initializeForm();
  }

  /**
   * Initialise le formulaire réactif
   */
  private initializeForm(): void {
    this.bookForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      author: ['', [Validators.required, Validators.minLength(3)]],
      genre: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      isbn: ['', [Validators.required, Validators.pattern(/^\d{10}(\d{3})?$/)]],
      publicationYear: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      pageCount: ['', [Validators.required, Validators.min(1)]],
      coverImage: ['https://rhbooks.com.ng/wp-content/uploads/2022/03/book-placeholder.png', Validators.required],
      rating: ['', [Validators.required, Validators.min(0), Validators.max(5)]],
      popularity: ['5', [Validators.required, Validators.min(1), Validators.max(10)]],
      borrowed: [false]
    });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.bookId = parseInt(id);
      this.loadBookForEdit(this.bookId);
    }
  }

  /**
   * Charge un livre pour l'édition
   */
  private loadBookForEdit(id: number): void {
    this.isLoading = true;
    this.bookService.getBookById(id).subscribe(
      book => {
        this.bookForm.patchValue(book);
        this.isLoading = false;
      },
      error => {
        console.error('Erreur lors du chargement du livre:', error);
        this.submitError = 'Erreur lors du chargement du livre';
        this.isLoading = false;
      }
    );
  }

  /**
   * Soumet le formulaire
   */
  submitForm(): void {
    if (!this.bookForm.valid) {
      this.submitError = 'Veuillez remplir correctement tous les champs';
      return;
    }

    this.isLoading = true;
    const formData = this.bookForm.value;

    if (this.isEditMode && this.bookId) {
      // Modification
      this.bookService.updateBook(this.bookId, formData).subscribe(
        () => {
          this.submitSuccess = 'Livre modifié avec succès!';
          setTimeout(() => this.router.navigate(['/detail', this.bookId]), 1500);
        },
        error => {
          console.error('Erreur lors de la modification:', error);
          this.submitError = 'Erreur lors de la modification du livre';
          this.isLoading = false;
        }
      );
    } else {
      // Création
      this.bookService.addBook(formData).subscribe(
        () => {
          this.submitSuccess = 'Livre ajouté avec succès!';
          setTimeout(() => this.router.navigate(['/list']), 1500);
        },
        error => {
          console.error('Erreur lors de l\'ajout:', error);
          this.submitError = 'Erreur lors de l\'ajout du livre';
          this.isLoading = false;
        }
      );
    }
  }

  /**
   * Récupère les erreurs d'un contrôle
   */
  getFieldError(fieldName: string): string {
    const field = this.bookForm.get(fieldName);
    if (field?.hasError('required')) {
      return `${fieldName} est obligatoire`;
    }
    if (field?.hasError('minlength')) {
      const minLength = field.getError('minlength').requiredLength;
      return `${fieldName} doit avoir au moins ${minLength} caractères`;
    }
    if (field?.hasError('pattern')) {
      return `${fieldName} n'a pas le bon format`;
    }
    if (field?.hasError('min')) {
      return `${fieldName} doit être supérieur à ${field.getError('min').min}`;
    }
    if (field?.hasError('max')) {
      return `${fieldName} doit être inférieur à ${field.getError('max').max}`;
    }
    return '';
  }

  /**
   * Vérifie si un champ a une erreur et a été touché
   */
  hasError(fieldName: string): boolean {
    const field = this.bookForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  /**
   * Annule l'édition
   */
  cancel(): void {
    if (this.isEditMode && this.bookId) {
      this.router.navigate(['/detail', this.bookId]);
    } else {
      this.router.navigate(['/list']);
    }
  }

  /**
   * Crée une URL d'image de prévisualisation
   */
  onImageUrlChange(): void {
    // La prévisualisation se fera en temps réel via [(ngModel)]
  }

  /**
   * Récupère l'URL actuelle de l'image pour la prévisualisation
   */
  getImagePreview(): string {
    return this.bookForm.get('coverImage')?.value || 'https://via.placeholder.com/200x300?text=No+Image';
  }
}
