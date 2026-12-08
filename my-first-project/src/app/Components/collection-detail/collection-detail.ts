import { Component, computed, inject, input, OnDestroy, OnInit } from '@angular/core';
import { CollectionServ } from '../../services/collection-serv';
import { RouterLink, Router } from '@angular/router';
import { SavedServ } from '../../services/saved-serv';
import { MatCard, MatCardActions, MatCardContent, MatCardHeader, MatCardSubtitle, MatCardTitle } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    RouterLink,
    MatCardHeader,
    MatCardTitle,
    MatCardSubtitle,
    MatCardContent,
    MatCardActions,
    MatIcon,
    MatCard,
    MatButton,
  ],
  selector: 'app-collection-detail',
  styleUrl: './collection-detail.scss',
  templateUrl: './collection-detail.html',
})
export class CollectionDetail implements OnInit, OnDestroy {
  protected collectionServ = inject(CollectionServ);
  protected savedServ = inject(SavedServ);
  private router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  id = input.required<string>();

  item = computed(() => {
    const itemId = Number(this.id());
    return this.collectionServ.getItemById(itemId);
  });
  //add a save/unsave toggle to detail page that reflects current state
  protected onToggleSave(itemId: number): void {
    this.savedServ.toggle(itemId);
    this.snackBar.open('Item saved', 'Item unsaved', {
      duration: 3000,
    });
  }
  private openedAt = 0;
  private itemName = '';
  ngOnInit(): void {
    const itemId = Number(this.id());
    const foundItem = this.collectionServ.getItemById(itemId);
    this.itemName = foundItem?.name ?? `Item #${itemId}`;
    this.openedAt = Date.now();

    console.log(`[lifecycle] opened: ${this.itemName}`);
  }
  ngOnDestroy(): void {
    const timeSpent = Math.round((Date.now() - this.openedAt) / 1000);
    console.log(`[lifecycle] closed: ${this.itemName} after ${timeSpent} seconds`);
  }

  protected toNumber(id: string | number): number {
    return Number(id);
  }
}
