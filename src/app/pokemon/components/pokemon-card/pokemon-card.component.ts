import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FavoritesService } from '../../../favorites/services/favorites.service';

export interface PokemonCardData {
  id: number;
  name: string;
  image: string;
}

@Component({
  selector: 'pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss',
})
export class CardComponent {
  @Input() pokemon!: PokemonCardData;
  @Output() details = new EventEmitter<void>();
  @Output() toggleFavorite = new EventEmitter<any>();
  @Input() isFavorite: boolean = false;

  constructor(private favoritesService: FavoritesService) {}

  addPokemonToFavorites() {
    const fav = {
      id: this.pokemon.id,
      name: this.pokemon.name,
      alias: this.pokemon.name,
      image: this.pokemon.image,
      createdAt: new Date(),
    };

    const result = this.favoritesService.add(fav);
    alert(result.message);
  }

  openDetails() {
    this.details.emit();
  }

  onToggleFavorite(event?: Event) {
    if (event) event.stopPropagation();
    this.toggleFavorite.emit(this.pokemon);
  }
}
