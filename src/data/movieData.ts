import type { Movie, Snack } from '../context/BookingContext';

export const CITIES = ['Mumbai', 'Delhi NCR', 'Ahmedabad', 'Pune', 'Bengaluru'];

export const BRANCHES_BY_CITY: Record<string, string[]> = {
  'Mumbai': [
    'Devgn Cinex: Nexus Seawoods, Navi Mumbai',
    'Devgn Cinex: R-Mall, Mulund',
    'Devgn Cinex: Sangam Cinema, Andheri East'
  ],
  'Delhi NCR': [
    'Devgn Cinex: Omaxe World Street, Faridabad',
    'Devgn Cinex: Galaxy Blue Sapphire, Noida'
  ],
  'Ahmedabad': [
    'Devgn Cinex: Himalaya Mall, Drive-In Rd',
    'Devgn Cinex: Agora Mall, Chandkheda'
  ],
  'Pune': [
    'Devgn Cinex: Elpro City Square, Chinchwad'
  ],
  'Bengaluru': [
    'Devgn Cinex: Vega City Mall, Bannerghatta Rd'
  ]
};

export const MOVIES: Movie[] = [
  {
    id: 'singham-again',
    title: 'Singham Again',
    poster: '/movies/148ae8b5-42a7-4dcb-bf34-e7c690847d88.jpg',
    banner: '/banners/e7e1f15f-3c77-4e8f-bbd8-7e217ccde086.jpg',
    synopsis: 'Super-cop Bajirao Singham returns to battle a dangerous new adversary threatening the peace of the nation. In a race against time, Singham marshals his trusted allies and forces to rescue his wife and deliver swift, explosive justice.',
    genre: ['Action', 'Thriller', 'Drama'],
    duration: '2h 45m',
    language: 'Hindi',
    format: ['2D', '3D', 'IMAX 2D'],
    rating: 'UA',
    ratingScore: 8.9,
    director: 'Rohit Shetty',
    releaseDate: 'Nov 1, 2026',
    cast: [
      { name: 'Ajay Devgn', role: 'Bajirao Singham', photo: '👨‍✈️' },
      { name: 'Kareena Kapoor', role: 'Avni Singham', photo: '👩' },
      { name: 'Ranveer Singh', role: 'Sangram Bhalerao', photo: '🤠' },
      { name: 'Akshay Kumar', role: 'Veer Sooryavanshi', photo: '🕵️‍♂️' }
    ]
  },
  {
    id: 'bhool-bhulaiyaa-3',
    title: 'Bhool Bhulaiyaa 3',
    poster: '/movies/27901f89-e697-4f4e-a3a3-7249e06be3ac.jpg',
    banner: '/banners/790bac11-a024-4656-986e-85f0a055b6b0.jpg',
    synopsis: 'Ruhaan (Rooh Baba) is back inside the haunted mansion of Rakhtghat. This time, he is pitted against not one, but two vengeful spirits claiming to be the real Manjulika, leading to double the chills and double the laughter.',
    genre: ['Comedy', 'Horror'],
    duration: '2h 38m',
    language: 'Hindi',
    format: ['2D'],
    rating: 'UA',
    ratingScore: 8.4,
    director: 'Anees Bazmee',
    releaseDate: 'Nov 1, 2026',
    cast: [
      { name: 'Kartik Aaryan', role: 'Rooh Baba', photo: '🧙‍♂️' },
      { name: 'Vidya Balan', role: 'Manjulika', photo: '🧟‍♀️' },
      { name: 'Madhuri Dixit', role: 'Ananya / Manjulika', photo: '💃' },
      { name: 'Trupti Dimri', role: 'Meera', photo: '👩‍⚕️' }
    ]
  },
  {
    id: 'pushpa-2',
    title: 'Pushpa 2: The Rule',
    poster: '/movies/473e3aca-fd02-4368-87bd-76d3c27e69db.jpg',
    banner: '/banners/52e6e638-9ed9-4838-8d83-8776f8c0d9ae.jpg',
    synopsis: 'Pushpa Raj has successfully established control over the red sandalwood smuggling trade. However, SP Bhanwar Singh Shekhawat returns with a vengeance, sparking an intense war of wits and raw power that tests Pushpa\'s rule.',
    genre: ['Action', 'Thriller', 'Drama'],
    duration: '3h 02m',
    language: 'Telugu / Hindi / Tamil',
    format: ['2D', '3D'],
    rating: 'A',
    ratingScore: 9.3,
    director: 'Sukumar',
    releaseDate: 'Dec 5, 2026',
    cast: [
      { name: 'Allu Arjun', role: 'Pushpa Raj', photo: '🧔' },
      { name: 'Rashmika Mandanna', role: 'Srivalli', photo: '👧' },
      { name: 'Fahadh Faasil', role: 'SP Bhanwar Singh', photo: '👮‍♂️' }
    ]
  },
  {
    id: 'dune-two',
    title: 'Dune: Part Two',
    poster: '/movies/5c40a921-3428-4877-ac8b-0a45a0717544.jpg',
    banner: '/banners/e7e1f15f-3c77-4e8f-bbd8-7e217ccde086.jpg',
    synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible future.',
    genre: ['Sci-Fi', 'Adventure', 'Action'],
    duration: '2h 46m',
    language: 'English',
    format: ['IMAX 2D', '2D'],
    rating: 'UA',
    ratingScore: 9.1,
    director: 'Denis Villeneuve',
    releaseDate: 'Mar 1, 2026',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides', photo: '🧑' },
      { name: 'Zendaya', role: 'Chani', photo: '👩🏾' },
      { name: 'Rebecca Ferguson', role: 'Lady Jessica', photo: '👩' },
      { name: 'Austin Butler', role: 'Feyd-Rautha Harkonnen', photo: '👨' }
    ]
  },
  {
    id: 'gladiator-two',
    title: 'Gladiator II',
    poster: '/movies/62d15df4-138e-442a-9c23-13e4f143c837.jpg',
    banner: '/banners/790bac11-a024-4656-986e-85f0a055b6b0.jpg',
    synopsis: 'Years after witnessing the death of the revered hero Maximus at the hands of his uncle, Lucius is forced to enter the Colosseum after his home is conquered by the tyrannical Emperors who now lead Rome with an iron fist.',
    genre: ['Action', 'Adventure', 'Drama'],
    duration: '2h 28m',
    language: 'English / Hindi',
    format: ['2D', 'IMAX 2D'],
    rating: 'A',
    ratingScore: 8.6,
    director: 'Ridley Scott',
    releaseDate: 'Nov 15, 2026',
    cast: [
      { name: 'Paul Mescal', role: 'Lucius Verus', photo: '⚔️' },
      { name: 'Pedro Pascal', role: 'Marcus Acacius', photo: '🛡️' },
      { name: 'Denzel Washington', role: 'Macrinus', photo: '🏛️' }
    ]
  },
  {
    id: 'deadpool-wolverine',
    title: 'Deadpool & Wolverine',
    poster: '/movies/8fd9e4ad-4bda-4c6b-b3e7-07b64d5f0eec.jpg',
    banner: '/banners/52e6e638-9ed9-4838-8d83-8776f8c0d9ae.jpg',
    synopsis: 'A listless Wade Wilson toils in civilian life until a threat to his home universe pulls him back into action, requiring him to team up with a reluctant and battle-scarred Wolverine to save their timelines.',
    genre: ['Action', 'Comedy', 'Sci-Fi'],
    duration: '2h 08m',
    language: 'English / Hindi',
    format: ['2D', '3D', 'IMAX 3D'],
    rating: 'A',
    ratingScore: 9.0,
    director: 'Shawn Levy',
    releaseDate: 'Jul 26, 2026',
    cast: [
      { name: 'Ryan Reynolds', role: 'Wade Wilson / Deadpool', photo: '🔴' },
      { name: 'Hugh Jackman', role: 'Logan / Wolverine', photo: '🟡' },
      { name: 'Emma Corrin', role: 'Cassandra Nova', photo: '🧠' }
    ]
  },
  {
    id: 'shaitaan',
    title: 'Shaitaan',
    poster: '/movies/dc65fb1f-641e-4365-9cba-2a9ae8048f8e.jpg',
    banner: '/banners/e7e1f15f-3c77-4e8f-bbd8-7e217ccde086.jpg',
    synopsis: 'A family\'s weekend retreat turns into a nightmare when an enigmatic stranger is invited inside. Using dark, hypnotic forces, he takes control of their daughter, forcing the father to make the ultimate choice.',
    genre: ['Horror', 'Thriller'],
    duration: '2h 12m',
    language: 'Hindi',
    format: ['2D'],
    rating: 'UA',
    ratingScore: 8.2,
    director: 'Vikas Bahl',
    releaseDate: 'Mar 8, 2026',
    cast: [
      { name: 'Ajay Devgn', role: 'Kabir', photo: '🧔' },
      { name: 'R. Madhavan', role: 'Vanraj (Shaitaan)', photo: '😈' },
      { name: 'Jyotika', role: 'Jyoti', photo: '👩' }
    ]
  }
];

export const SHOWTIMES_DATA = [
  { id: 'st1', time: '10:30 AM', format: '2D', priceClass: 'Classic', price: 180 },
  { id: 'st2', time: '01:15 PM', format: '2D', priceClass: 'Classic', price: 210 },
  { id: 'st3', time: '04:00 PM', format: '3D', priceClass: 'Prime', price: 280 },
  { id: 'st4', time: '07:30 PM', format: '3D', priceClass: 'Prime', price: 320 },
  { id: 'st5', time: '09:00 PM', format: 'IMAX 2D', priceClass: 'Recliner', price: 450 },
  { id: 'st6', time: '10:45 PM', format: '2D', priceClass: 'Classic', price: 190 }
] as const;

export const SNACKS: Snack[] = [
  { id: 'popcorn-large', name: 'Caramel Gold Popcorn (Large)', price: 290, image: '🍿', category: 'popcorn', quantity: 0 },
  { id: 'popcorn-med', name: 'Salted Popcorn (Medium)', price: 220, image: '🍿', category: 'popcorn', quantity: 0 },
  { id: 'coke-large', name: 'Ice Cold Cola (Large)', price: 180, image: '🥤', category: 'drink', quantity: 0 },
  { id: 'nachos', name: 'Cheese Nachos with Salsa', price: 240, image: '🌮', category: 'snack', quantity: 0 },
  { id: 'combo-max', name: 'Blockbuster Combo (Large Popcorn + 2 Drinks)', price: 540, image: '🍔', category: 'combo', quantity: 0 },
];
