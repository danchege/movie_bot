import React from 'react';

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer">
      <div className="relative h-64 bg-gray-700">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full object-cover"
        />
        {movie.rating && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-gray-900 font-bold px-2 py-1 rounded-full text-sm">
            ⭐ {movie.rating}
          </div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-1 truncate">
          {movie.title}
        </h3>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-gray-400 text-sm">
            {movie.year || movie.releaseDate}
          </span>
          <span className="text-purple-400 text-sm font-semibold">
            {movie.genre}
          </span>
        </div>
        
        <p className="text-gray-300 text-sm line-clamp-2 mb-2">
          {movie.description}
        </p>
        
        {movie.recommendedBecause && (
          <p className="text-purple-300 text-xs italic">
            💡 {movie.recommendedBecause}
          </p>
        )}
        
        {movie.anticipationLevel && (
          <p className="text-green-400 text-xs font-semibold">
            🔥 {movie.anticipationLevel}
          </p>
        )}
      </div>
    </div>
  );
};

export default MovieCard;
