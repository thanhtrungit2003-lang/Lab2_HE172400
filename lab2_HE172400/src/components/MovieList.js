import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies, searchTerm, onBookTicket }) {
  const filteredMovies = movies.filter(
    (movie) =>
      movie.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      movie.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div id="movies" className="container my-4">
      <h4 className="mb-3">Now Showing</h4>
      {filteredMovies.length === 0 ? (
        <p className="text-muted">No movies found.</p>
      ) : (
        <div className="row g-3">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="col-12 col-md-6 col-lg-4">
              <MovieCard movie={movie} onBookTicket={onBookTicket} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MovieList;
