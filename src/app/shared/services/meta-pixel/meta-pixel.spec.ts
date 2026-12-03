import { TestBed } from '@angular/core/testing';
import { environment } from '../../../../environments/environment';
import { MetaPixelService } from './meta-pixel';

describe('MetaPixelService', () => {
  let service: MetaPixelService;
  let calls: unknown[][];

  beforeEach(() => {
    calls = [];
    environment.metaPixel.enabled = true;
    window.fbq = (...args: unknown[]) => {
      calls.push(args);
    };
    TestBed.configureTestingModule({});
    service = TestBed.inject(MetaPixelService);
  });

  afterEach(() => {
    environment.metaPixel.enabled = false;
    delete window.fbq;
    delete window._fbq;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('tracks a standard event with its parameters', () => {
    service.track('Purchase', { value: 1750, currency: 'MXN' });

    expect(calls).toEqual([['track', 'Purchase', { value: 1750, currency: 'MXN' }]]);
  });

  it('tracks a custom event', () => {
    service.trackCustom('TicketPhaseClick', { content_name: 'Tijuana' });

    expect(calls).toEqual([['trackCustom', 'TicketPhaseClick', { content_name: 'Tijuana' }]]);
  });

  it('does not throw when the pixel is not loaded', () => {
    delete window.fbq;

    expect(() => service.track('PageView')).not.toThrow();
  });

  it('loads the pixel and sends the first PageView when enabled', () => {
    delete window.fbq;
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    TestBed.inject(MetaPixelService);

    expect(window.fbq).toBeDefined();
    expect(window._fbq).toBe(window.fbq);
  });

  it('does not load or track anything when disabled', () => {
    environment.metaPixel.enabled = false;
    delete window.fbq;
    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    const disabled = TestBed.inject(MetaPixelService);
    disabled.track('Purchase', { value: 1750, currency: 'MXN' });
    disabled.trackCustom('TicketPhaseClick');

    expect(window.fbq).toBeUndefined();
    expect(calls).toEqual([]);
  });
});
