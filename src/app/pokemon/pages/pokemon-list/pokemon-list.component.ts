import { Component, OnInit, OnDestroy } from '@angular/core';
import { PageEvent } from '@angular/material/paginator';
import { FormControl } from '@angular/forms';
import { Subscription, of } from 'rxjs';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
  catchError,
} from 'rxjs/operators';
import { PokemonService } from '../../services/pokemon.service';
import { MatDialog } from '@angular/material/dialog';
import { PokemonDetailModalComponent } from '../../components/pokemon-detail-modal/pokemon-detail-modal.component';
import { PokemonDetail } from '../../interfaces/pokemon.interface';
import { FavoritesService } from '../../../favorites/services/favorites.service';
import { Favorite } from '../../../favorites/interfaces/favorite.interface';
import { AlertService } from '../../../shared/services/alert.service';

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemon-list.component.html',
  styleUrls: ['./pokemon-list.component.scss'],
})
export class PokemonListComponent implements OnInit, OnDestroy {
  pokemons: any[] = [];
  totalPokemons = 0;
  pageSize = 24;
  offset = 0;
  isLoading = false;
  isSearching = false;

  favoriteIds = new Set<number>();

  searchControl = new FormControl<string>('');
  private sub = new Subscription();

  constructor(
    private pokemonService: PokemonService,
    private dialog: MatDialog,
    private favoritesService: FavoritesService,
    private AlertService: AlertService
  ) {}

  ngOnInit(): void {
    this.loadPokemons();

    const s = this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => {
          this.offset = 0;
          this.isSearching = true;
          this.isLoading = true;
        }),
        switchMap((term) => {
          const nameSearch = (term ?? '').trim();
          if (!nameSearch) {
            return this.pokemonService
              .getPokemons(this.offset, this.pageSize)
              .pipe(
                catchError((err) => {
                  this.AlertService.error('Error cargando pokemones');

                  console.error(err);
                  return of({ count: 0, pokemons: [] });
                })
              );
          }
          return this.pokemonService
            .searchByName(nameSearch, this.offset, this.pageSize)
            .pipe(
              catchError((err) => {
                this.AlertService.error('Error cargando pokemones');
                return of({ count: 0, pokemons: [] });
              })
            );
        })
      )
      .subscribe((res: any) => {
        this.pokemons = res?.pokemons ?? [];
        this.totalPokemons = res?.count ?? 0;
        this.isLoading = false;
        this.isSearching = false;
      });

    const favSub = this.favoritesService.favorites$.subscribe((favs) => {
      this.favoriteIds = new Set(favs.map((f) => f.id));
    });

    this.sub.add(s);
    this.sub.add(favSub);
  }

  loadPokemons() {
    this.isLoading = true;
    this.pokemonService
      .getPokemons(this.offset, this.pageSize)
      .pipe(
        catchError((err) => {
          this.AlertService.error(
            'Ha ocurrido un error en el API cargando los Pokemones'
          );
          console.error('Error loading pokemons:', err);
          return of({ count: 0, pokemons: [] });
        })
      )
      .subscribe((response: any) => {
        this.pokemons = response.pokemons;
        this.totalPokemons = response.count;
        this.isLoading = false;
      });
  }

  changePage(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.offset = event.pageIndex * event.pageSize;
    console.log('Page changed:', this.offset, this.pageSize);
    // Si tenemos una buqueda activa, vuelvo a ejecutar la búsqueda paginada
    const searchTerm = (this.searchControl.value || '').trim();
    this.isLoading = true;
    if (!searchTerm) {
      this.loadPokemons();
    } else {
      this.pokemonService
        .searchByName(searchTerm, this.offset, this.pageSize)
        .pipe(
          catchError((err: any) => {
            this.AlertService.error('Error cargando pokemones');
            console.error(err);
            return of({ count: 0, pokemons: [] });
          })
        )
        .subscribe((res: any) => {
          this.pokemons = res.pokemons;
          this.totalPokemons = res.count;
          this.isLoading = false;
        });
    }
  }

  openPokemonDetails(details: PokemonDetail) {
    this.pokemonService.getPokemonById(details.id).subscribe((data) => {
      this.dialog.open(PokemonDetailModalComponent, {
        width: '600px',
        data: data,
      });
    });
  }

  onToggleFavorite(pokemon: any) {
    const fav: any = {
      id: pokemon.id,
      alias: pokemon.name,
      name: pokemon.name,
      image: pokemon.sprites?.front_default ?? pokemon.image,
    };

    const result = this.favoritesService.toggleFavorite(fav);

    if (result.ok) {
      // alert(result.message);
      this.AlertService.success(result.message);
      return;
    } else {
      this.AlertService.error(result.message);
    }
  }

  trackById(index: number, item: any) {
    return item.id;
  }

  clearSearch() {
    this.searchControl.setValue('');
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
