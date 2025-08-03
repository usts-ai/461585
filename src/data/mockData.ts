import { Tournament, Field, Product, User, Stat } from '../types';

export const tournaments: Tournament[] = [
  {
    id: '1',
    name: 'Tournoi de Tennis Paris Open',
    location: 'Paris, France',
    date: '15 septembre 2025',
    maxParticipants: 32,
    currentParticipants: 24,
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    description: 'Participez au plus grand tournoi de tennis amateur de Paris avec des joueurs de tous niveaux.',
  },
  {
    id: '2',
    name: 'Challenge Football 5v5',
    location: 'Lyon, France',
    date: '22 septembre 2025',
    maxParticipants: 40,
    currentParticipants: 32,
    image: 'https://images.unsplash.com/photo-1624526267942-7d273655006c?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    description: 'Tournoi de football en équipes de 5 joueurs. Prix et trophées pour les gagnants!',
  },
  {
    id: '3',
    name: 'Basket 3x3 Challenge',
    location: 'Marseille, France',
    date: '5 octobre 2025',
    maxParticipants: 24,
    currentParticipants: 14,
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    description: 'Tournoi de basketball 3x3 ouvert à tous. Ambiance garantie!',
  }
];

export const fields: Field[] = [
  {
    id: '1',
    name: 'Centre Sportif Jean Bouin',
    location: 'Paris 16ème',
    distance: 2.5,
    availability: ['Lundi: 14h-20h', 'Mercredi: 10h-18h', 'Vendredi: 14h-22h'],
    image: 'https://images.unsplash.com/photo-1487466365202-1afdb86c764e?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.8
  },
  {
    id: '2',
    name: 'Complexe Sportif des Lilas',
    location: 'Les Lilas',
    distance: 4.2,
    availability: ['Mardi: 9h-21h', 'Jeudi: 13h-21h', 'Samedi: 10h-17h'],
    image: 'https://images.unsplash.com/photo-1586335651279-f60f97d3d3d7?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.5
  },
  {
    id: '3',
    name: 'Stade Pierre de Coubertin',
    location: 'Paris 16ème',
    distance: 3.7,
    availability: ['Lundi: 10h-16h', 'Mercredi: 14h-22h', 'Samedi: 9h-18h', 'Dimanche: 10h-15h'],
    image: 'https://images.unsplash.com/photo-1583414223261-89dace7e7a85?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    rating: 4.9
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Maillot officiel du tournoi',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1605348532760-6753d2c43329?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    category: 'Vêtements',
    description: 'Maillot officiel du tournoi avec logo brodé.'
  },
  {
    id: '2',
    name: 'Ballon de football professionnel',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1614632537423-5e1c7618b1b0?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    category: 'Équipement',
    description: 'Ballon de football professionnel utilisé pendant les matchs officiels.'
  },
  {
    id: '3',
    name: 'Casquette du tournoi',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    category: 'Accessoires',
    description: 'Casquette officielle aux couleurs du tournoi.'
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Thomas Dupont',
    quote: "Ce système d'inscription a rendu l'organisation de notre tournoi tellement plus simple ! Plus de stress, tout est géré parfaitement.",
    role: 'Organisateur de tournoi',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb'
  },
  {
    id: '2',
    name: 'Marie Laurent',
    quote: "Trouver un terrain près de chez moi n'a jamais été aussi facile. L'application est intuitive et les notifications sont très utiles !",
    role: 'Joueuse de basket',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb'
  },
  {
    id: '3',
    name: 'Paul Martin',
    quote: "La boutique en ligne propose des équipements de qualité à prix raisonnables. Les livraisons sont rapides et le service client est excellent.",
    role: 'Participant régulier',
    avatar: 'https://images.unsplash.com/photo-1548449112-96a38a643324?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb'
  }
];

export const stats: Stat[] = [
  {
    label: 'Joueurs inscrits',
    value: 12500,
    prefix: '+',
  },
  {
    label: 'Tournois organisés',
    value: 450,
    prefix: '+',
  },
  {
    label: 'Terrains disponibles',
    value: 320,
  },
  {
    label: 'Taux de satisfaction',
    value: 98,
    suffix: '%',
  }
];

export const users: User[] = [
  {
    id: '1',
    name: 'Julien Blanc',
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    team: 'Les Invincibles'
  },
  {
    id: '2',
    name: 'Camille Leroux',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    team: 'Les Faucons'
  },
  {
    id: '3',
    name: 'Alexandre Martin',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&q=80&fm=jpg&crop=entropy&cs=tinysrgb',
    team: 'Les Champions'
  }
];
