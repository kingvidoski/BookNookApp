import WarehouseLogo from '@/assets/vendors/warehouse-stationery.svg';
import HachetteLogo from '@/assets/vendors/h-brand.svg';
import JstorLogo from '@/assets/vendors/jstor.svg';
import KuromiLogo from '@/assets/vendors/kuromi.svg';
import GoodayLogo from '@/assets/vendors/gooday.svg';
import CraneLogo from '@/assets/vendors/crane-and-co.svg';
import WattpadLogo from '@/assets/vendors/wattpad.svg';
import PeppaLogo from '@/assets/vendors/peppa-pig.svg';
import PelotonLogo from '@/assets/vendors/peloton.svg';
import type { VendorLogoSource } from '@/features/home/components/VendorLogo';

export type Vendor = {
  id: string;
  name: string;
  rating: number;
  logo: VendorLogoSource;
};

export const vendorsFixture: Vendor[] = [
  {
    id: 'warehouse',
    name: 'Warehouse Stationery',
    rating: 4.8,
    logo: WarehouseLogo,
  },
  {
    id: 'hachette',
    name: 'Hachette',
    rating: 4.6,
    logo: HachetteLogo,
  },
  {
    id: 'jstor',
    name: 'JSTOR',
    rating: 4.7,
    logo: JstorLogo,
  },
  {
    id: 'kuromi',
    name: 'Kuromi',
    rating: 4.5,
    logo: KuromiLogo,
  },
  {
    id: 'gooday',
    name: 'GooDay',
    rating: 4.9,
    logo: GoodayLogo,
  },
  {
    id: 'crane',
    name: 'Crane & Co.',
    rating: 4.6,
    logo: CraneLogo,
  },
  {
    id: 'wattpad',
    name: 'Wattpad Books',
    rating: 4.2,
    logo: WattpadLogo,
  },
  {
    id: 'peppa',
    name: 'Peppa Pig',
    rating: 4.4,
    logo: PeppaLogo,
  },
  {
    id: 'peloton',
    name: 'Peloton',
    rating: 4.3,
    logo: PelotonLogo,
  },
];

export const vendorCategoryFilters = [
  { id: 'all', label: 'All' },
  { id: 'books', label: 'Books' },
  { id: 'poems', label: 'Poems' },
  { id: 'special', label: 'Special for you' },
  { id: 'stationery', label: 'Stationery' },
] as const;
