import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import MovieSection from './components/MovieSection'
import { moviesAPI, recommendationsAPI, upcomingAPI } from './services/api'

function App() {
  const [movies, setMovies] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [moviesData, recsData, upcomingData] = await Promise.all([
        moviesAPI.getAll(),
        recommendationsAPI.getAll(),
        upcomingAPI.getAll(),
      ]);
      
      setMovies(moviesData.data || []);
      setRecommendations(recsData.data || []);
      setUpcoming(upcomingData.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (query) => {
    console.log('Searching for:', query);
    // TODO: Implement search functionality
  };

  return (
    <div className="min-h-screen bg-gray-900">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} />
        
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="text-white text-2xl">Loading...</div>
          </div>
        ) : (
          <div className="space-y-12">
            <MovieSection 
              title="New Movies" 
              movies={movies}
              subtitle="Latest releases and popular movies"
            />
            
            <MovieSection 
              title="Recommended for You" 
              movies={recommendations}
              subtitle="Personalized suggestions based on your preferences"
            />
            
            <MovieSection 
              title="Coming Soon" 
              movies={upcoming}
              subtitle="Upcoming releases to look forward to"
            />
          </div>
        )}
      </main>
      
      <footer className="bg-gray-800 text-gray-300 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 MovieBot. Your personal movie assistant.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
