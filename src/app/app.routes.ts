import { Routes } from '@angular/router';
import { BookListComponent } from './components/book-list/book-list.component';
import { BookDetailComponent } from './components/book-detail/book-detail.component';
import { BookFormComponent } from './components/book-form/book-form.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { BorrowedBooksComponent } from './components/borrowed-books/borrowed-books.component';
import { HomeComponent } from './components/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'list', component: BookListComponent },
  { path: 'detail/:id', component: BookDetailComponent },
  { path: 'add', component: BookFormComponent },
  { path: 'edit/:id', component: BookFormComponent },
  { path: 'favorites', component: FavoritesComponent },
  { path: 'borrowed', component: BorrowedBooksComponent },
  { path: '**', redirectTo: '/' }
];
