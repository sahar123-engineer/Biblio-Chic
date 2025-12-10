import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FavoritesService } from '../../services/favorites.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  favoriteCount: number = 0;

  constructor(
    private favoritesService: FavoritesService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.favoritesService.favorites$.subscribe(() => {
      this.favoriteCount = this.favoritesService.getFavoriteCount();
    });
  }

  /**
   * Navigue vers la page d'accueil
   */
  navigateHome(): void {
    this.router.navigate(['/']);
  }
}
