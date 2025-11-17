import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { AlertService } from '../../../shared/services/alert.service';

@Component({
  selector: 'app-edit-alias-page',
  templateUrl: './edit-alias-page.component.html',
  styleUrl: './edit-alias-page.component.scss',
})
export class EditAliasPageComponent {
  id!: number;
  form!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private fb: FormBuilder,
    private favoritesService: FavoritesService,
    private alertService: AlertService
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      alias: [
        '',
        [
          Validators.required,
          Validators.minLength(3),
          Validators.pattern(/^[a-zA-Z0-9]+$/),
        ],
      ],
    });

    this.id = Number(this.route.snapshot.paramMap.get('id'));

    const fav = this.favoritesService.getAll().find((f) => f.id === this.id);
    if (!fav) return;

    this.form.patchValue({ alias: fav.alias });
  }

  save() {
    if (this.form.invalid) return;

    const alias = this.form.value.alias!;
    const result = this.favoritesService.updateAlias(this.id, alias);

    if (!result.ok) {
      // alert(result.message);
      this.alertService.error(result.message);
      return;
    }

    this.alertService.success('Alias actualizado correctamente');

    this.router.navigate(['/favoritos']);
  }
}
