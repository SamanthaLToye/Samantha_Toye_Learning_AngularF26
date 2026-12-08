import { Component, computed, inject, input, effect, viewChild, ElementRef, afterNextRender } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CollectionServ } from '../../services/collection-serv';
import { collection } from '../../shared/collection';
import { crossRefMint, keywordValidator } from '../../shared/custVal';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatOption, MatSelect } from '@angular/material/select';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';
@Component({
  imports: [
    ReactiveFormsModule,
    MatFormField,
    MatInput,
    MatError,
    MatLabel,
    MatHint,
    MatSelect,
    MatOption,
    MatButton,
  ],
  selector: 'app-collection-form',
  styleUrl: './collection-form.scss',
  templateUrl: './collection-form.html',
})
export class CollectionForm {
  private fb = inject(FormBuilder);
  private collectionServ = inject(CollectionServ);
  private router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  id = input<string>();
  protected isEditMode = computed(() => this.id() !== undefined);
  //read the first input from collection form using viewChild
  readonly firstRun = viewChild.required<ElementRef<HTMLInputElement>>('firstField');
  protected collectForm = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(3), keywordValidator]],
      category: ['Collectible'],
      value: [0, Validators.required],
      condition: ['Mint'],
    },
    {
      validators: [crossRefMint],
    },
  );
  constructor() {
    effect(() => {
      const id = this.id();
      if (id === undefined) {
        return;
      }
      const collection = this.collectionServ.getCollection(Number(id));
      if (collection) {
        this.collectForm.patchValue({ ...collection, condition: collection.condition });
      }
    });
    //By adding this in the constructor it is part of the initial page build, where if we had it in the ngOnInit it wouldn't work because the lifecycle would already be done before it's added.
    afterNextRender(() => {
      this.firstRun().nativeElement.focus();
    });
  }
  protected onSubmit(): void {
    if (this.collectForm.invalid) {
      return;
    }
    const formValue = this.collectForm.getRawValue();
    const id = this.isEditMode() ? Number(this.id()) : this.collectionServ.nextId();

    //added snackBar to update and add item
    if (this.isEditMode()) {
      this.collectionServ.updateCollection({ id, ...formValue } as collection);
      this.snackBar.open('Item updated', 'Dismiss', {
        duration: 3000,
      });
    } else {
      this.collectionServ.addCollection({ id, ...formValue } as collection);
      this.snackBar.open('Item added', 'Dismiss', {
        duration: 3000,
      });
    }
    this.collectForm.reset();
    this.router.navigate(['/items']);
  }
}
