import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LayoutPageComponent } from '../shared/layout-page/layout-page.component';
import { FavoritesPageComponent } from './pages/favorites-page/favorites-page.component';
import { EditAliasPageComponent } from './pages/edit-alias-page/edit-alias-page.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutPageComponent,
    children: [
      { path: '', component: FavoritesPageComponent },
      {
        path: 'editar/:id',
        component: EditAliasPageComponent,
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FavoritesRoutingModule {}
