export interface Tournament {
  id: string;
  name: string;
  location: string;
  date: string;
  maxParticipants: number;
  currentParticipants: number;
  image: string;
  description: string;
}

export interface Field {
  id: string;
  name: string;
  location: string;
  distance: number;
  availability: string[];
  image: string;
  rating: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  team?: string;
}

export interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
}
