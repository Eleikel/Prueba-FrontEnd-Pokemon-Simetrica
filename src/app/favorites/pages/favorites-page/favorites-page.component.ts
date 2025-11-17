import { Component } from '@angular/core';
import { Favorite } from '../../interfaces/favorite.interface';
import { FavoritesService } from '../../services/favorites.service';
import { MatDialog } from '@angular/material/dialog';
import { PokemonDetailModalComponent } from '../../../pokemon/components/pokemon-detail-modal/pokemon-detail-modal.component';
import { PokemonService } from '../../../pokemon/services/pokemon.service';
import { AlertService } from '../../../shared/services/alert.service';

@Component({
  selector: 'app-favorites-page',
  templateUrl: './favorites-page.component.html',
  styleUrl: './favorites-page.component.scss',
})
export class FavoritesPageComponent {
  favorites: Favorite[] = [];

  constructor(
    private favoritesService: FavoritesService,
    private pokemonService: PokemonService,
    private dialog: MatDialog,
    private AlertService: AlertService
  ) {}

  ngOnInit(): void {
    this.favorites = this.favoritesService.getAll();
    this.favoritesService.favorites$.subscribe((f) => (this.favorites = f));
  }

  remove(id: number) {
    this.favoritesService.remove(id);
    this.AlertService.success('Pokemon eliminado de favoritos correctamente');
  }

  openPokemonDetails(details: any) {
    this.pokemonService.getPokemonById(details.id).subscribe((data) => {
      this.dialog.open(PokemonDetailModalComponent, {
        width: '600px',
        data: data,
      });
    });
  }
}
