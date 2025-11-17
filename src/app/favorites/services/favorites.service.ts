import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Favorite } from '../interfaces/favorite.interface';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private storageKey = 'favorites';

  private favoritesSubject = new BehaviorSubject<Favorite[]>(this.getStored());

  favorites$ = this.favoritesSubject.asObservable();

  constructor() {}

  private getStored(): Favorite[] {
    const data = sessionStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private updateStorage(favorites: Favorite[]) {
    sessionStorage.setItem(this.storageKey, JSON.stringify(favorites));
    this.favoritesSubject.next(favorites);
  }

  getAll(): Favorite[] {
    return this.getStored();
  }

  add(fav: Favorite): { ok: boolean; message: string } {
    const current = this.getStored();

    if (current.length >= 10) {
      return {
        ok: false,
        message: 'Solo puedes guardar un máximo de 10 favoritos.',
      };
    }

    if (current.find((x) => x.id === fav.id)) {
      return { ok: false, message: 'Este Pokémon ya está en favoritos.' };
    }

    current.push(fav);
    this.updateStorage(current);

    return { ok: true, message: 'Agregado a favoritos.' };
  }

  remove(id: number) {
    const updated = this.getStored().filter((f) => f.id !== id);
    this.updateStorage(updated);
  }

  updateAlias(id: number, alias: string): { ok: boolean; message: string } {
    const current = this.getStored();

    if (
      current.some(
        (f) => f.alias.toLowerCase() === alias.toLowerCase() && f.id !== id
      )
    ) {
      return { ok: false, message: 'Ese alias ya se está usando.' };
    }

    const favorito = current.find((f) => f.id === id);
    if (!favorito) return { ok: false, message: 'Favorito no encontrado.' };

    favorito.alias = alias;

    this.updateStorage(current);

    return { ok: true, message: 'Alias actualizado correctamente.' };
  }

  isFavorite(id: number): boolean {
    return this.favoritesSubject.value.some((f) => f.id === id);
  }

  toggleFavorite(fav: Favorite): { ok: boolean; message: string } {
    if (this.isFavorite(fav.id)) {
      this.remove(fav.id);
      return { ok: true, message: 'Eliminado de favoritos.' };
    }

    return this.add(fav);
  }
}
