import { Injectable } from '@angular/core';

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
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

/**
 * Thin wrapper around the Meta Pixel `fbq` global injected in `index.html`.
 * Every call is a no-op when the pixel is blocked or not loaded yet.
 */
@Injectable({ providedIn: 'root' })
export class MetaPixelService {
  track(event: MetaStandardEvent, params?: MetaEventParams): void {
    window.fbq?.('track', event, params);
  }

  trackCustom(event: string, params?: MetaEventParams): void {
    window.fbq?.('trackCustom', event, params);
  }
}
