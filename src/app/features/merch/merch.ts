import { Component, OnInit, inject } from '@angular/core';
import { MetaPixelService } from '../../shared/services/meta-pixel/meta-pixel';

@Component({
  selector: 'app-merch',
  imports: [],
  templateUrl: './merch.html',
  styleUrl: './merch.scss',
})
export class Merch implements OnInit {
  private readonly metaPixel = inject(MetaPixelService);

  ngOnInit(): void {
    this.metaPixel.track('ViewContent', {
      content_name: 'Merch oficial Tijuana Rockea 2027',
      content_type: 'product',
    });
  }
}
