import { Component, inject } from '@angular/core';
import { MetaPixelService } from '../../shared/services/meta-pixel/meta-pixel';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly metaPixel = inject(MetaPixelService);

  onEmailClick(department: string): void {
    this.metaPixel.track('Contact', { content_name: department });
  }
}
