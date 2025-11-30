// interfaces/index.ts

export interface Listing {
  id: string;
  title: string;
  location: string;
  pricePerNight: number;
  imageUrl: string;
  type: string;
}

export interface CardProps {
  listing: Listing;
}

export interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

export interface Address {
  city: string;
  country: string;
  street?: string;
  state?: string;
}

export interface Review {
  name: string;
  avatar: string;
  rating: number;
  comment: string;
  date?: string;
}

export interface PropertyProps {
  name: string;
  rating: number;
  address: Address;
  image: string;
  description: string;
  category: string[];
  price: number;
  reviews: Review[];
  offers?: string[];
}
