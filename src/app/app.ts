import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { NavbarComponent } from './layout/navbar/navbar.component';
import { MetaPixelService } from './shared/services/meta-pixel/meta-pixel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('tickets-event-frontend');

  private readonly router = inject(Router);
  private readonly metaPixel = inject(MetaPixelService);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    // `MetaPixelService` sends the first PageView when it loads the pixel, so the initial
    // navigation is skipped to avoid counting it twice. Every later route change is a new page view.
    let isInitialNavigation = true;

    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        if (isInitialNavigation) {
          isInitialNavigation = false;
          return;
        }
        this.metaPixel.track('PageView');
      });
  }
}
