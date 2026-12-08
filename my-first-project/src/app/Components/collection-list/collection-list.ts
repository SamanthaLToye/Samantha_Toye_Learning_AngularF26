import { Component, computed, inject, signal } from '@angular/core';
import { CollectionListItem} from '../collection-list-item/collection-list-item';
import { collectionEv } from '../../shared/collectionEv';
import { CollectionServ } from '../../services/collection-serv';
import { RouterLink } from '@angular/router';
import { CommonModule, DecimalPipe, } from '@angular/common';
import { SavedServ } from '../../services/saved-serv';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatProgressBar } from '@angular/material/progress-bar';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { MatButton } from '@angular/material/button';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [
    RouterLink,
    CollectionListItem,
    CommonModule,
    DecimalPipe,
    MatFormField,
    MatIcon,
    MatProgressBar,
    MatTab,
    MatTabGroup,
    MatButton,
    MatLabel,
    MatInput,
    MatPaginator,
  ],
  selector: 'app-collection-list',
  styleUrl: './collection-list.scss',
  templateUrl: './collection-list.html',
})
//list an array of 4 or more content items
export class CollectionList {
  CollectionServ = inject(CollectionServ);
  protected savedServ = inject(SavedServ);
  private readonly snackBar = inject(MatSnackBar);

  collectible = this.CollectionServ.CollectionList;

  //Part 4 A.10: add a mat-paginator to your main list use signal for pageIndex, pageSize and 3 pageSizeOptions
  protected pageIndex = signal(0);
  protected pageSize = signal(6);
  protected readonly pageSizeOptions = [3, 6, 12];

  //add in a computed to the collection list for the search key query
  protected filteredItems = computed(() => {
    const query = this.savedServ.searchQuery().trim().toLowerCase();
    const items = this.collectible();

    //adding a filter() and includes() for the query will show all items
    if (!query) {
      return items;
    }
    // matches the items from the search name or category
    return items.filter(
      (item) =>
        (item.name ?? '').toLowerCase().includes(query) ||
        (item.category ?? '').toLowerCase().includes(query),
    );
  });

  //total items for the paginator length
  protected totalItems = computed(() => this.filteredItems().length);

  //slice the filtered items on the page
  protected paginatedItems = computed(() => {
    const startIndex = this.pageIndex() * this.pageSize();
    return this.filteredItems().slice(startIndex, startIndex + this.pageSize());
  });

  //update page signal from paginator event
  protected onPageChange(event: PageEvent): void {
    this.pageIndex.set(event.pageIndex);
    this.pageSize.set(event.pageSize);
  }

  //update the search query signal as user enters name or category
  protected onSearchChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.savedServ.setSearchQuery(input.value);
    this.pageIndex.set(0);
  }
  //add the snackBar to remove item
  handleItemClick(event: collectionEv): void {
    console.log(`Collectible ID ${event.id} action: ${event.action}`);
    if (event.action === 'remove') {
      this.CollectionServ.removeCollection(event.id);
      this.snackBar.open('Item deleted', 'Dismiss', {
        duration: 3000,
      });
    }
  }
}
