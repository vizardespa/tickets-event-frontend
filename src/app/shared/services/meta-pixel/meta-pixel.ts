import { Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: (...args: unknown[]) => void;
  }
}

/** The `fbq` queue stub that buffers calls until `fbevents.js` replaces it. */
interface FbqStub {
  (...args: unknown[]): void;
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  push: FbqStub;
  loaded: boolean;
  version: string;
}

/** Standard events used across the app. @see https://developers.facebook.com/docs/meta-pixel/reference */
export type MetaStandardEvent =
  'PageView' | 'ViewContent' | 'InitiateCheckout' | 'AddPaymentInfo' | 'Purchase' | 'Contact';

export interface MetaContent {
  id: string;
  quantity: number;
  item_price?: number;
}

export interface MetaEventParams {
  value?: number;
  currency?: string;
  content_ids?: string[];
  content_name?: string;
  content_type?: 'product' | 'product_group';
  contents?: MetaContent[];
  num_items?: number;
  [key: string]: unknown;
}

function createFbqStub(): FbqStub {
  const queue: unknown[][] = [];
  const fbq = ((...args: unknown[]) => {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      queue.push(args);
    }
  }) as FbqStub;
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = '2.0';
  fbq.queue = queue;
  return fbq;
}

/**
 * Thin wrapper around the Meta Pixel `fbq` global, which this service injects itself.
 *
 * The pixel only loads when `environment.metaPixel.enabled` is set, so production builds track
 * and local development stays out of the pixel's data. Every call is a no-op when the pixel is
 * disabled, blocked, or not loaded yet.
 */
@Injectable({ providedIn: 'root' })
export class MetaPixelService {
  private readonly enabled = environment.metaPixel.enabled;

  constructor() {
    if (this.enabled) {
      this.load();
    }
  }

  track(event: MetaStandardEvent, params?: MetaEventParams): void {
    if (!this.enabled) return;
    window.fbq?.('track', event, params);
  }

  trackCustom(event: string, params?: MetaEventParams): void {
    if (!this.enabled) return;
    window.fbq?.('trackCustom', event, params);
  }

  /** Injects `fbevents.js`, then sends the initial `PageView` for the first page load. */
  private load(): void {
    if (window.fbq) return;

    const fbq = createFbqStub();
    window.fbq = fbq;
    window._fbq = fbq;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    fbq('init', environment.metaPixel.pixelId);
    fbq('track', 'PageView');
  }
}
