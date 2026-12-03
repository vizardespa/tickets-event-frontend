import { TestBed } from '@angular/core/testing';
import { MetaPixelService } from './meta-pixel';

describe('MetaPixelService', () => {
  let service: MetaPixelService;
  let calls: unknown[][];

  beforeEach(() => {
    calls = [];
    window.fbq = (...args: unknown[]) => {
      calls.push(args);
    };
    TestBed.configureTestingModule({});
    service = TestBed.inject(MetaPixelService);
  });

  afterEach(() => {
    delete window.fbq;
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
});
