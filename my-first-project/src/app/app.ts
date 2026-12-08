import { Component, inject, viewChild } from '@angular/core';
import { collection } from './shared/collection';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LockServ } from './services/lock-serv';
import { ErrorServ } from './services/error-serv';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatToolbar } from '@angular/material/toolbar';
import { MatIcon, MatIconRegistry } from '@angular/material/icon';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { MatListModule } from '@angular/material/list';

@Component({
  imports: [
    RouterOutlet,
    RouterLink,
    MatButton,
    MatToolbar,
    MatIcon,
    MatSidenavModule,
    MatListModule,
    MatIconButton,
  ],
  selector: 'app-root',
  standalone: true,
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class AppComponent {
  lockServ = inject(LockServ);
  errorServ = inject(ErrorServ);
  private iconRegistry = inject(MatIconRegistry);
  private readonly breakpointObserver = inject(BreakpointObserver);
  private readonly sidenav = viewChild<MatSidenav>('sidenav');

  protected readonly isHandset = toSignal(
    this.breakpointObserver.observe(Breakpoints.Handset).pipe(map((result) => result.matches)),
    { initialValue: false },
  );
  protected closeSidenav(): void {
    void this.sidenav()?.close();
  }
  //create array with 6 instances of my collection
  collection: collection[] = [
    {
      id: 1,
      name: 'Babe Ruth & Lou Gerhig Card',
      category: 'Trading Card',
      value: 7000.0,
      condition: 'Mint',
    },
    {
      id: 2,
      name: 'Star Wars Figure',
      category: 'Figure',
      value: 125.0,
      condition: 'Near Mint',
    },
    {
      id: 3,
      name: 'Detroit Tigers Signed Ball',
      category: 'Collectible',
      value: 175.0,
      condition: 'Near Mint',
    },
    {
      id: 4,
      name: 'Charizard Model Display',
      category: 'Figure',
      value: 100.0,
    },
    {
      id: 5,
      name: 'Comic Book Superman Issue 15',
      category: 'Collectible',
      value: 45.0,
      condition: 'Near Mint',
    },
    {
      id: 6,
      name: 'Michael Jordan Baseball Card',
      category: 'Trading Card',
      value: 50.0,
      condition: 'Near Mint',
    },
    {
      id: 7,
      name: 'Superman Action Figure',
      category: 'Figure',
      value: 89.0,
    },
  ];
}
