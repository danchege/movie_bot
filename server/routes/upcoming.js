import express from 'express';

const router = express.Router();

// Placeholder upcoming movies data
const placeholderUpcoming = [
  {
    id: 1,
    title: 'Dune: Part Three',
    releaseDate: '2026-12-18',
    genre: 'Sci-Fi',
    description: 'The continuation of Paul Atreides\' epic journey.',
    poster: 'https://via.placeholder.com/300x450?text=Dune+3',
    anticipationLevel: 'Very High'
  },
  {
    id: 2,
    title: 'Avatar 4',
    releaseDate: '2026-12-25',
    genre: 'Sci-Fi',
    description: 'The fourth installment in the Avatar franchise.',
    poster: 'https://via.placeholder.com/300x450?text=Avatar+4',
    anticipationLevel: 'High'
  },
  {
    id: 3,
    title: 'The Batman II',
    releaseDate: '2026-10-03',
    genre: 'Action',
    description: 'The Dark Knight returns for another thrilling adventure.',
    poster: 'https://via.placeholder.com/300x450?text=Batman+2',
    anticipationLevel: 'Very High'
  },
  {
    id: 4,
    title: 'Mission: Impossible 8',
    releaseDate: '2025-05-23',
    genre: 'Action',
    description: 'Ethan Hunt faces his most dangerous mission yet.',
    poster: 'https://via.placeholder.com/300x450?text=MI8',
    anticipationLevel: 'High'
  }
];

// GET /api/upcoming - Get upcoming movies
router.get('/', (req, res) => {
  res.json({
    success: true,
    count: placeholderUpcoming.length,
    data: placeholderUpcoming
  });
});

export default router;
