import { Component, OnInit, inject, input } from '@angular/core';
import { MotionMode } from '../../shared/models/motion-mode.model';
import { MetaPixelService } from '../../shared/services/meta-pixel/meta-pixel';

@Component({
  selector: 'app-history',
  imports: [],
  templateUrl: './history.html',
  styleUrl: './history.scss',
})
export class History implements OnInit {
  private readonly metaPixel = inject(MetaPixelService);

  readonly ufoMotion = input<MotionMode>('loop');

  ngOnInit(): void {
    this.metaPixel.track('ViewContent', {
      content_name: 'Historia Tijuana Rockea 2027',
      content_type: 'product',
    });
  }
}
