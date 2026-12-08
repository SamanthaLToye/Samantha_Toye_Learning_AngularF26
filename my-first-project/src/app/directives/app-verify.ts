import { Directive, input, output, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../Components/confirm-dialog/confirm-dialog';
// added the appVerify to the collection-list-item.html button and imported to the TypeScript
@Directive({
  selector: '[appVerify]',
  host: {
    '(click)': 'onHostClick($event)',
    },
})
export class AppVerify {
  private readonly dialog = inject(MatDialog);

  warning = input('Are you sure you want to delete this item?', { alias: 'appVerify' });
  confirmed = output<void>();

  //Part 5 A.10 update the directive to open with dialog instead of confirm()
  protected onHostClick(event: MouseEvent): void {
    event.stopPropagation();

    const dialogRef = this.dialog.open(ConfirmDialog, {
      data: { message: this.warning() },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.confirmed.emit();
      }
    });
    }
}
