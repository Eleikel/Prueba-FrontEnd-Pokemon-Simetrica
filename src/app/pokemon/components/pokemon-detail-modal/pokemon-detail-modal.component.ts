import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { PokemonDetail } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-pokemon-detail-modal',
  templateUrl: './pokemon-detail-modal.component.html',
  styleUrl: './pokemon-detail-modal.component.scss',
})
export class PokemonDetailModalComponent {
  public pokemonDetail: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: PokemonDetail,
    public dialogRef: MatDialogRef<PokemonDetailModalComponent>
  ) {}

  close() {
    this.dialogRef.close();
  }

  getStatName(statName: string): string {
    const statNames: { [key: string]: string } = {
      hp: 'HP',
      attack: 'Ataque',
      defense: 'Defensa',
      'special-attack': 'At. Esp.',
      'special-defense': 'Def. Esp.',
      speed: 'Velocidad',
    };
    return statNames[statName] || statName;
  }

  getStatPercentage(baseStat: number): number {
    const maxStat = 200;
    const percentage = (baseStat / maxStat) * 100;
    return Math.min(percentage, 100);
  }
}
