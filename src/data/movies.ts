
export interface Movie {
  id: string
  title: string
  poster: string
  backdrop: string
  rating: number
  duration: string
  genre: string
  year: number
  description: string
}

export const featuredMovie: Movie = {
  id: 'inception',
  title: 'Inception',
  poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
  backdrop: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
  rating: 8.8,
  duration: '2h 28m',
  genre: 'Sci-Fi',
  year: 2010,
  description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.'
}

export const trendingMovies: Movie[] = [
  {
    id: 'dune',
    title: 'Dune',
    poster: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.0,
    duration: '2h 35m',
    genre: 'Sci-Fi',
    year: 2021,
    description: 'A noble family becomes embroiled in a war for control over the galaxy\'s most valuable asset.'
  },
  {
    id: 'spiderman',
    title: 'Spider-Man: No Way Home',
    poster: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.4,
    duration: '2h 28m',
    genre: 'Action',
    year: 2021,
    description: 'With Spider-Man\'s identity now revealed, Peter asks Doctor Strange for help.'
  },
  {
    id: 'batman',
    title: 'The Batman',
    poster: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 7.8,
    duration: '2h 56m',
    genre: 'Action',
    year: 2022,
    description: 'Batman ventures into Gotham City\'s underworld when a sadistic killer leaves behind a trail of cryptic clues.'
  },
  {
    id: 'topgun',
    title: 'Top Gun: Maverick',
    poster: 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.3,
    duration: '2h 10m',
    genre: 'Action',
    year: 2022,
    description: 'After thirty years, Maverick is still pushing the envelope as a top naval aviator.'
  },
  {
    id: 'avatar2',
    title: 'Avatar: The Way of Water',
    poster: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 7.6,
    duration: '3h 12m',
    genre: 'Sci-Fi',
    year: 2022,
    description: 'Jake Sully lives with his newfound family formed on the extrasolar moon Pandora.'
  },
  {
    id: 'blackpanther2',
    title: 'Black Panther: Wakanda Forever',
    poster: 'https://images.pexels.com/photos/8832835/pexels-photo-8832835.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8832835/pexels-photo-8832835.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 6.7,
    duration: '2h 41m',
    genre: 'Action',
    year: 2022,
    description: 'The people of Wakanda fight to protect their home from intervening world powers.'
  }
]

export const popularMovies: Movie[] = [
  {
    id: 'avengers',
    title: 'Avengers: Endgame',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.4,
    duration: '3h 1m',
    genre: 'Action',
    year: 2019,
    description: 'The Avengers assemble once more in order to reverse Thanos\' actions and restore balance to the universe.'
  },
  {
    id: 'joker',
    title: 'Joker',
    poster: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.4,
    duration: '2h 2m',
    genre: 'Drama',
    year: 2019,
    description: 'A mentally troubled comedian is disregarded and mistreated by society.'
  },
  {
    id: 'parasite',
    title: 'Parasite',
    poster: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.6,
    duration: '2h 12m',
    genre: 'Thriller',
    year: 2019,
    description: 'A poor family schemes to become employed by a wealthy family by infiltrating their household.'
  },
  {
    id: 'interstellar',
    title: 'Interstellar',
    poster: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.6,
    duration: '2h 49m',
    genre: 'Sci-Fi',
    year: 2014,
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.'
  },
  {
    id: 'darkknight',
    title: 'The Dark Knight',
    poster: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 9.0,
    duration: '2h 32m',
    genre: 'Action',
    year: 2008,
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.'
  },
  {
    id: 'pulpfiction',
    title: 'Pulp Fiction',
    poster: 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.9,
    duration: '2h 34m',
    genre: 'Crime',
    year: 1994,
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence.'
  }
]

export const newReleases: Movie[] = [
  {
    id: 'oppenheimer',
    title: 'Oppenheimer',
    poster: 'https://images.pexels.com/photos/8832835/pexels-photo-8832835.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8832835/pexels-photo-8832835.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 8.3,
    duration: '3h',
    genre: 'Biography',
    year: 2023,
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.'
  },
  {
    id: 'barbie',
    title: 'Barbie',
    poster: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 6.9,
    duration: '1h 54m',
    genre: 'Comedy',
    year: 2023,
    description: 'Barbie and Ken are having the time of their lives in the colorful and seemingly perfect world of Barbie Land.'
  },
  {
    id: 'johnwick4',
    title: 'John Wick: Chapter 4',
    poster: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991448/pexels-photo-7991448.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 7.7,
    duration: '2h 49m',
    genre: 'Action',
    year: 2023,
    description: 'John Wick uncovers a path to defeating The High Table.'
  },
  {
    id: 'guardiansofgalaxy3',
    title: 'Guardians of the Galaxy Vol. 3',
    poster: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8721342/pexels-photo-8721342.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 7.9,
    duration: '2h 30m',
    genre: 'Action',
    year: 2023,
    description: 'Still reeling from the loss of Gamora, Peter Quill rallies his team to defend the universe.'
  },
  {
    id: 'fastx',
    title: 'Fast X',
    poster: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/7991266/pexels-photo-7991266.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 5.8,
    duration: '2h 21m',
    genre: 'Action',
    year: 2023,
    description: 'Dom Toretto and his family are targeted by the vengeful son of drug kingpin Hernan Reyes.'
  },
  {
    id: 'indianajones5',
    title: 'Indiana Jones and the Dial of Destiny',
    poster: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=400',
    backdrop: 'https://images.pexels.com/photos/8832832/pexels-photo-8832832.jpeg?auto=compress&cs=tinysrgb&w=1200',
    rating: 6.5,
    duration: '2h 34m',
    genre: 'Adventure',
    year: 2023,
    description: 'Archaeologist Indiana Jones races against time to retrieve a legendary artifact.'
  }
]

export const allMovies: Movie[] = [
  featuredMovie,
  ...trendingMovies,
  ...popularMovies,
  ...newReleases
]

export const genres = [
  'Action',
  'Adventure',
  'Biography',
  'Comedy',
  'Crime',
  'Drama',
  'Sci-Fi',
  'Thriller'
]
