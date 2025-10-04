import express from 'express';

const router = express.Router();

// Placeholder recommendations data
const placeholderRecommendations = [
  {
    id: 1,
    title: 'Interstellar',
    year: 2014,
    rating: 8.6,
    genre: 'Sci-Fi',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    poster: 'https://via.placeholder.com/300x450?text=Interstellar',
    recommendedBecause: 'Based on your interest in Inception'
  },
  {
    id: 2,
    title: 'The Prestige',
    year: 2006,
    rating: 8.5,
    genre: 'Mystery',
    description: 'After a tragic accident, two stage magicians engage in a battle to create the ultimate illusion.',
    poster: 'https://via.placeholder.com/300x450?text=The+Prestige',
    recommendedBecause: 'Directed by Christopher Nolan'
  },
  {
    id: 3,
    title: 'The Godfather',
    year: 1972,
    rating: 9.2,
    genre: 'Crime',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    poster: 'https://via.placeholder.com/300x450?text=Godfather',
    recommendedBecause: 'Similar to Pulp Fiction'
  },
  {
    id: 4,
    title: 'Fight Club',
    year: 1999,
    rating: 8.8,
    genre: 'Drama',
    description: 'An insomniac office worker and a devil-may-care soap maker form an underground fight club.',
    poster: 'https://via.placeholder.com/300x450?text=Fight+Club',
    recommendedBecause: 'Trending in your genre preferences'
  }
];

// GET /api/recommendations - Get personalized recommendations
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: placeholderRecommendations.length,
    data: placeholderRecommendations
  });
});

export default router;
