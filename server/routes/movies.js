import express from 'express';

const router = express.Router();

// Placeholder movie data
const placeholderMovies = [
  {
    id: 1,
    title: 'The Shawshank Redemption',
    year: 1994,
    rating: 9.3,
    genre: 'Drama',
    description: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.',
    poster: 'https://via.placeholder.com/300x450?text=Shawshank'
  },
  {
    id: 2,
    title: 'The Dark Knight',
    year: 2008,
    rating: 9.0,
    genre: 'Action',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.',
    poster: 'https://via.placeholder.com/300x450?text=Dark+Knight'
  },
  {
    id: 3,
    title: 'Inception',
    year: 2010,
    rating: 8.8,
    genre: 'Sci-Fi',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.',
    poster: 'https://via.placeholder.com/300x450?text=Inception'
  },
  {
    id: 4,
    title: 'Pulp Fiction',
    year: 1994,
    rating: 8.9,
    genre: 'Crime',
    description: 'The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.',
    poster: 'https://via.placeholder.com/300x450?text=Pulp+Fiction'
  }
];

// GET /api/movies - Get all movies
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: placeholderMovies.length,
    data: placeholderMovies
  });
});

// GET /api/movies/:id - Get a specific movie
router.get('/:id', (req, res) => {
  const movie = placeholderMovies.find(m => m.id === parseInt(req.params.id));
  if (movie) {
    res.json({
      success: true,
      data: movie
    });
  } else {
    res.status(404).json({
      success: false,
      message: 'Movie not found'
    });
  }
});

export default router;
