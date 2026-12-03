import { Component, OnInit, computed, inject, input } from '@angular/core';
import { MetaPixelService } from '../../shared/services/meta-pixel/meta-pixel';

export type BandColor = 'white' | 'yellow';

export interface Band {
  name: string;
  color?: BandColor;
}

/** A single rendered row of bands. Each line can hold a different number of bands. */
export type BandLine = readonly Band[];

const DEFAULT_LINES: BandLine[] = [
  [{ name: 'ALDO LADO A' }, { name: 'ALLISON' }, { name: 'ANGELINA' }, { name: 'ANTENA SHOW' }],
  [{ name: 'BATOPILAS' }, { name: 'CICUTA' }, { name: 'DON' }, { name: 'EL GRAN SILENCIO' }],
  [{ name: 'FERZY' }, { name: 'GIULIANA' }, { name: 'JARDIN' }, { name: 'LA TROPA INCONTROLABLE' }],
  [{ name: 'LE VACANCES' }, { name: 'LOS BLINKERS' }, { name: 'LOS DE ABAJO' }],
  [{ name: 'LOS VIEJOS' }, { name: 'LOST ACAPULCO' }, { name: 'MARIACHI AND GUN' }],
  [{ name: 'MILLONARIO' }, { name: 'MUTANT BEANS' }, { name: 'ORQUESKA' }],
  [{ name: 'PAN DE MUERTO' }, { name: 'REBEL CATS' }, { name: 'RESORTE' }, { name: 'SILVERIO' }],
  [
    { name: 'SILENT LUNE' },
    { name: 'SULTAN' },
    { name: 'VALLES' },
    { name: 'VICTIMAS DR CEREBRO' },
  ],
];

function getBandsLinesWithColor(bands: BandLine[]) {
  let color = 'yellow';
  return bands.map((bandLine) =>
    bandLine.map((band, index) => {
      color = color == 'white' ? 'yellow' : 'white';
      return {
        ...band,
        color,
      } as Band;
    })
  );
}

@Component({
  selector: 'app-line-up',
  imports: [],
  templateUrl: './line-up.html',
  styleUrl: './line-up.scss',
})
export class LineUp implements OnInit {
  private readonly metaPixel = inject(MetaPixelService);

  /** The lines to render, each with its own number of bands. */
  readonly lines = input<readonly BandLine[]>(getBandsLinesWithColor(DEFAULT_LINES));

  /** How many of the configured lines to render. Defaults to all of them. */
  readonly linesToRender = input<number>();

  /** The lines actually rendered, limited by `linesToRender`. */
  readonly visibleLines = computed<readonly BandLine[]>(() => {
    const lines = this.lines();
    const limit = this.linesToRender();
    if (limit === undefined) {
      return lines;
    }
    return lines.slice(0, Math.max(0, Math.floor(limit)));
  });

  ngOnInit(): void {
    this.metaPixel.track('ViewContent', {
      content_name: 'Line Up Tijuana Rockea 2027',
      content_type: 'product',
    });
  }
}
