import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, of } from 'rxjs';
import { map, switchMap, catchError, shareReplay } from 'rxjs/operators';
import { environments } from '../../../environments/environments';
import {
  PokemonDetail,
  PokemonListResponse,
} from '../interfaces/pokemon.interface';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private baseUrl = environments.baseUrl;
  private allNames$ = null as unknown as import('rxjs').Observable<
    { name: string; url: string }[]
  >;
  private ALL_LIMIT = 2000;

  constructor(private http: HttpClient) {}

  getPokemons(offset = 0, limit = 20) {
    return this.http
      .get<PokemonListResponse>(
        `${this.baseUrl}/pokemon?offset=${offset}&limit=${limit}`
      )
      .pipe(
        switchMap((response) => {
          const detailsRequests = response.results.map((r) =>
            this.http.get<PokemonDetail>(r.url)
          );
          return forkJoin(detailsRequests).pipe(
            map((details: PokemonDetail[]) => ({
              count: response.count,
              pokemons: details.map((d) => ({
                id: d.id,
                name: d.name,
                image: d.sprites.front_default,
              })),
            }))
          );
        })
      );
  }

  // Aqui obtenemos y cacheamos todos los nombres (estoy usando shareReplay para cache) ._.
  private fetchAllNames() {
    if (!this.allNames$) {
      this.allNames$ = this.http
        .get<PokemonListResponse>(
          `${this.baseUrl}/pokemon?offset=0&limit=${this.ALL_LIMIT}`
        )
        .pipe(
          map((r) => r.results),
          shareReplay(1)
        );
    }
    return this.allNames$;
  }

  searchByName(name: string, offset = 0, limit = 24) {
    const pokemonName = name.trim().toLowerCase();
    if (!pokemonName) {
      return this.getPokemons(offset, limit);
    }

    return this.fetchAllNames().pipe(
      switchMap((results) => {
        const filtered = results.filter((r) => r.name.startsWith(pokemonName));
        const total = filtered.length;
        const page = filtered.slice(offset, offset + limit);
        if (!page.length) {
          return of({ count: total, pokemons: [] });
        }
        const detailsRequests = page.map((r) =>
          this.http.get<PokemonDetail>(r.url).pipe(catchError(() => of(null)))
        );
        return forkJoin(detailsRequests).pipe(
          map((details: Array<PokemonDetail | null>) => ({
            count: total,
            pokemons: details.filter(Boolean).map((d) => ({
              id: (d as PokemonDetail).id,
              name: (d as PokemonDetail).name,
              image: (d as PokemonDetail).sprites.front_default,
            })),
          }))
        );
      })
    );
  }

  getPokemonById(id: number) {
    return this.http.get(`${this.baseUrl}/pokemon/${id}`);
  }
}
