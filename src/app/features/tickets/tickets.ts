import { Component, inject } from '@angular/core';
import { TicketType, TicketTypePhase } from '../../shared/models/ticket-type.model';
import { MetaPixelService } from '../../shared/services/meta-pixel/meta-pixel';
import { TicketPhase } from './ticket-phase/ticket-phase';

@Component({
  selector: 'app-tickets',
  imports: [TicketPhase],
  templateUrl: './tickets.html',
  styleUrl: './tickets.scss',
})
export class Tickets {
  private readonly metaPixel = inject(MetaPixelService);

  // Turn off all date-based phase logic (past/future/AGOTADO) on this static list.
  readonly useDateRangeValidation = false;

  promoPhase = {
    name: $localize`Promo Navidad`,
    description: $localize`Promo Navidad`,
    price: 499,
    purchaseStartAt: '2026-12-01T00:00:00Z',
    purchaseEndAt: '2026-12-31T23:59:59Z',
    dateRangeLabel: $localize`01 DICIEMBRE AL 31 DICIEMBRE`,
    imagePath: 'assets/img/promo_navidad_2026.jpeg',
    purchasable: true,
    isCurrentPhase: true,
  };

  promoPhase2 = {
    name: $localize`Promo Navidad 2`,
    description: $localize`Promo Navidad 2`,
    price: 499,
    purchaseStartAt: '2026-12-07T00:00:00Z',
    purchaseEndAt: '2026-12-20T23:59:59Z',
    dateRangeLabel: $localize`07 DICIEMBRE AL 20 DICIEMBRE`,
    imagePath: 'assets/img/promo_navidad_2026_2.jpeg',
    purchasable: true,
    isCurrentPhase: true,
  };

  promoPhase3 = {
    name: $localize`Promo Navidad 3`,
    description: $localize`Promo Navidad 3`,
    price: 499,
    purchaseStartAt: '2026-12-20T00:00:00Z',
    purchaseEndAt: '2026-12-31T23:59:59Z',
    dateRangeLabel: $localize`20 DICIEMBRE AL 31 DICIEMBRE`,
    imagePath: 'assets/img/promo_navidad_2026_3.jpeg',
    purchasable: true,
    isCurrentPhase: true,
  };

  tickets: TicketTypePhase[] = [
    {
      name: $localize`Comunidad`,
      description: $localize`Acceso a la primera fase de venta de boletos.`,
      price: 1350,
      purchaseStartAt: '2026-11-16T00:00:00Z',
      purchaseEndAt: '2026-12-31T23:59:59Z',
      dateRangeLabel: $localize`16 NOVIEMBRE AL 31 DICIEMBRE`,
      imagePath: 'assets/img/TJ_GHOST.png',
      purchasable: true,
      isCurrentPhase: true,
    },
    {
      name: 'Tijuana',
      description: $localize`Boleto General Fase Tijuana`,
      price: 1750,
      purchaseStartAt: '2027-01-01T00:00:00Z',
      purchaseEndAt: '2027-02-28T23:59:59Z',
      dateRangeLabel: $localize`1 ENERO AL 28 FEBRERO`,
      imagePath: 'assets/img/TJ_CEBRA.png',
      purchasable: true,
      isCurrentPhase: false,
    },
    {
      name: $localize`Rockea`,
      description: $localize`Boleto General Fase Rockea`,
      price: 2450,
      purchaseStartAt: '2027-03-01T00:00:00Z',
      purchaseEndAt: '2027-04-30T23:59:59Z',
      dateRangeLabel: $localize`1 MARZO AL 30 ABRIL`,
      imagePath: 'assets/img/TJ_MANO.png',
      purchasable: true,
      isCurrentPhase: false,
    },
    {
      name: $localize`Punk`,
      description: $localize`Boleto General Fase Punk`,
      price: 2950,
      purchaseStartAt: '2027-05-01T00:00:00Z',
      purchaseEndAt: '2027-06-30T23:59:59Z',
      dateRangeLabel: $localize`1 MAYO AL 30 JUNIO`,
      imagePath: 'assets/img/TJ_SKULL.png',
      purchasable: true,
      isCurrentPhase: false,
    },
  ];

  onTicketClick(ticketType?: TicketType | TicketTypePhase) {
    // The sale itself happens on ticketon.com, so the click is the start of the checkout flow.
    this.metaPixel.track('InitiateCheckout', {
      currency: 'MXN',
      content_type: 'product',
      num_items: 1,
      ...(ticketType && {
        value: ticketType.price,
        content_ids: [ticketType.name],
        content_name: ticketType.name,
      }),
    });
    window.open('https://ticketon.com/tl/azs73yw', '_blank');
  }
}
