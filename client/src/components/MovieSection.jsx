import React from 'react';
import MovieCard from './MovieCard';

const MovieSection = ({ title, subtitle, movies }) => {
  return (
    <section className="mb-12">
      <div className="mb-6">
        <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
        {subtitle && <p className="text-gray-400">{subtitle}</p>}
      </div>
      
      {movies.length === 0 ? (
        <div className="text-gray-400 text-center py-8">
          No movies available
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
};

export default MovieSection;
