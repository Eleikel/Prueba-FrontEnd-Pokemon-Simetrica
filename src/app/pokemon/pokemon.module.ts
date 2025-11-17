import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PokemonRoutingModule } from './pokemon-routing.module';
import { MaterialModule } from '../material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { PokemonListComponent } from './pages/pokemon-list/pokemon-list.component';
import { CardComponent } from './components/pokemon-card/pokemon-card.component';
import { LayoutPageComponent } from '../shared/layout-page/layout-page.component';
import { PokemonDetailModalComponent } from './components/pokemon-detail-modal/pokemon-detail-modal.component';

@NgModule({
  declarations: [
    PokemonListComponent,
    CardComponent,
    LayoutPageComponent,
    PokemonDetailModalComponent,
  ],
  imports: [
    CommonModule,
    PokemonRoutingModule,
    MaterialModule,
    ReactiveFormsModule,
  ],
})
export class PokemonModule {}
