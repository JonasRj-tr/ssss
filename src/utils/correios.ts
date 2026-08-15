import { ShippingOption, CartItem } from '../types';

interface DestinationInfo {
  state: string;
  city?: string;
  cep: string;
}

// Region pricing & delivery matrices based on MT / Central Brazil origin
const REGION_SHIPPING_TABLE: Record<
  string,
  {
    pacBase: number;
    pacDays: string;
    sedexBase: number;
    sedexDays: string;
  }
> = {
  // Mato Grosso (Local / State origin)
  MT: { pacBase: 14.90, pacDays: '2 a 4 dias úteis', sedexBase: 22.90, sedexDays: '1 a 2 dias úteis' },
  
  // Centro-Oeste
  MS: { pacBase: 19.90, pacDays: '4 a 6 dias úteis', sedexBase: 34.90, sedexDays: '2 a 3 dias úteis' },
  GO: { pacBase: 19.90, pacDays: '4 a 6 dias úteis', sedexBase: 34.90, sedexDays: '2 a 3 dias úteis' },
  DF: { pacBase: 19.90, pacDays: '3 a 5 dias úteis', sedexBase: 32.90, sedexDays: '2 a 3 dias úteis' },
  
  // Sudeste
  SP: { pacBase: 22.90, pacDays: '4 a 7 dias úteis', sedexBase: 39.90, sedexDays: '2 a 3 dias úteis' },
  RJ: { pacBase: 24.90, pacDays: '5 a 8 dias úteis', sedexBase: 42.90, sedexDays: '2 a 4 dias úteis' },
  MG: { pacBase: 23.90, pacDays: '5 a 8 dias úteis', sedexBase: 41.90, sedexDays: '2 a 4 dias úteis' },
  ES: { pacBase: 26.90, pacDays: '6 a 9 dias úteis', sedexBase: 46.90, sedexDays: '3 a 4 dias úteis' },
  
  // Sul
  PR: { pacBase: 25.90, pacDays: '5 a 8 dias úteis', sedexBase: 45.90, sedexDays: '3 a 4 dias úteis' },
  SC: { pacBase: 27.90, pacDays: '6 a 9 dias úteis', sedexBase: 49.90, sedexDays: '3 a 5 dias úteis' },
  RS: { pacBase: 29.90, pacDays: '7 a 10 dias úteis', sedexBase: 54.90, sedexDays: '3 a 5 dias úteis' },
  
  // Nordeste
  BA: { pacBase: 28.90, pacDays: '7 a 11 dias úteis', sedexBase: 52.90, sedexDays: '3 a 5 dias úteis' },
  PE: { pacBase: 32.90, pacDays: '8 a 12 dias úteis', sedexBase: 59.90, sedexDays: '4 a 6 dias úteis' },
  CE: { pacBase: 34.90, pacDays: '8 a 13 dias úteis', sedexBase: 62.90, sedexDays: '4 a 6 dias úteis' },
  MA: { pacBase: 33.90, pacDays: '8 a 13 dias úteis', sedexBase: 61.90, sedexDays: '4 a 6 dias úteis' },
  PB: { pacBase: 34.90, pacDays: '8 a 13 dias úteis', sedexBase: 63.90, sedexDays: '4 a 6 dias úteis' },
  RN: { pacBase: 35.90, pacDays: '9 a 14 dias úteis', sedexBase: 65.90, sedexDays: '4 a 6 dias úteis' },
  AL: { pacBase: 33.90, pacDays: '8 a 13 dias úteis', sedexBase: 62.90, sedexDays: '4 a 6 dias úteis' },
  SE: { pacBase: 32.90, pacDays: '8 a 12 dias úteis', sedexBase: 59.90, sedexDays: '4 a 6 dias úteis' },
  PI: { pacBase: 34.90, pacDays: '8 a 13 dias úteis', sedexBase: 63.90, sedexDays: '4 a 6 dias úteis' },
  
  // Norte
  AM: { pacBase: 39.90, pacDays: '10 a 16 dias úteis', sedexBase: 78.90, sedexDays: '5 a 8 dias úteis' },
  PA: { pacBase: 36.90, pacDays: '9 a 15 dias úteis', sedexBase: 69.90, sedexDays: '4 a 7 dias úteis' },
  RO: { pacBase: 24.90, pacDays: '5 a 8 dias úteis', sedexBase: 44.90, sedexDays: '3 a 4 dias úteis' },
  AC: { pacBase: 38.90, pacDays: '9 a 15 dias úteis', sedexBase: 72.90, sedexDays: '5 a 8 dias úteis' },
  RR: { pacBase: 44.90, pacDays: '12 a 18 dias úteis', sedexBase: 84.90, sedexDays: '6 a 9 dias úteis' },
  AP: { pacBase: 42.90, pacDays: '11 a 17 dias úteis', sedexBase: 79.90, sedexDays: '5 a 8 dias úteis' },
  TO: { pacBase: 26.90, pacDays: '6 a 9 dias úteis', sedexBase: 46.90, sedexDays: '3 a 5 dias úteis' }
};

/**
 * Calculates Correios shipping options (PAC, SEDEX, and Retirada no Ateliê)
 * automatically based on destination CEP/UF, subtotal, and cart item volume.
 */
export function calculateCorreiosShipping(
  destination: DestinationInfo,
  subtotal: number,
  items: CartItem[] = [],
  freeShippingThreshold: number = 199
): ShippingOption[] {
  const uf = (destination.state || '').toUpperCase().trim();
  const regionConfig = REGION_SHIPPING_TABLE[uf] || {
    pacBase: 24.90,
    pacDays: '5 a 9 dias úteis',
    sedexBase: 44.90,
    sedexDays: '2 a 4 dias úteis'
  };

  // Quantity factor: +R$ 2,50 per additional item in cart after first 2 items
  const totalItemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const extraWeightCost = Math.max(0, totalItemCount - 2) * 2.20;

  const rawPacPrice = Math.round((regionConfig.pacBase + extraWeightCost) * 100) / 100;
  const rawSedexPrice = Math.round((regionConfig.sedexBase + extraWeightCost * 1.5) * 100) / 100;

  const qualifiesForFreeShipping = subtotal >= freeShippingThreshold && subtotal > 0;
  const pacPrice = qualifiesForFreeShipping ? 0 : rawPacPrice;

  const options: ShippingOption[] = [
    {
      id: 'pac',
      name: 'PAC',
      serviceName: 'Correios PAC Econômico',
      price: pacPrice,
      days: regionConfig.pacDays,
      isFree: qualifiesForFreeShipping
    },
    {
      id: 'sedex',
      name: 'SEDEX',
      serviceName: 'Correios SEDEX Expresso',
      price: rawSedexPrice,
      days: regionConfig.sedexDays,
      isFree: false
    },
    {
      id: 'retirada',
      name: 'Retirada no Ateliê',
      serviceName: 'Retirada Combinada no Ateliê',
      price: 0,
      days: 'Pronta Entrega / Agendamento',
      isFree: true
    }
  ];

  return options;
}
