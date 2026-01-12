
export interface Property {
  id: string;
  type: string;
  status: 'For Sale' | 'Sold';
  price: number;
  beds: number;
  baths: number;
  sqft: number;
  address: string;
  city: string;
  state: string;
  zip: string;
  daysOnHouzeo: number;
  images: string[];
  lat: number;
  lng: number;
  isFavorite?: boolean;
}
