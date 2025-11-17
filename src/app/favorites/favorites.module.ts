import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FavoritesRoutingModule } from './favorites-routing.module';
import { EditAliasPageComponent } from './pages/edit-alias-page/edit-alias-page.component';
import { FavoritesPageComponent } from './pages/favorites-page/favorites-page.component';
import { MaterialModule } from '../material/material.module';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [FavoritesPageComponent, EditAliasPageComponent],
  imports: [
    CommonModule,
    FavoritesRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
  ],
})
export class FavoritesModule {}
