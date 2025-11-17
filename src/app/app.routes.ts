import { Routes } from '@angular/router';
import { FavoritesPageComponent } from './favorites/pages/favorites-page/favorites-page.component';
import { EditAliasPageComponent } from './favorites/pages/edit-alias-page/edit-alias-page.component';

export const routes: Routes = [
  {
    path: 'pokemon',
    loadChildren: () =>
      import('./pokemon/pokemon.module').then((m) => m.PokemonModule),
  },
  {
    path: 'favoritos',
    loadChildren: () =>
      import('./favorites/favorites.module').then((m) => m.FavoritesModule),
    // component: FavoritesPageComponent,
    // children: [{ path: '', component: FavoritesPageComponent }],
  },

  {
    path: '',
    redirectTo: 'pokemon',
    pathMatch: 'full',
  },
];
