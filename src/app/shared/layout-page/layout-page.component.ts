import { Component } from '@angular/core';
import { FavoritesService } from '../../favorites/services/favorites.service';

@Component({
  selector: 'app-layout-page',
  templateUrl: './layout-page.component.html',
  styleUrl: './layout-page.component.scss',
})
export class LayoutPageComponent {
  public sidebarItems = [
    { label: 'Pokemones', icon: 'catching_pokemon', url: '/pokemon' },
    { label: 'Favoritos', icon: 'favorite', url: '/favoritos' },
  ];

  constructor(private favoritesService: FavoritesService) {}

  get totalPokemonFavorite(): number {
    return this.favoritesService.getAll().length;
  }
}
