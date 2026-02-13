import React from 'react'
import MovieCard from './MovieCard';

const MovieList = ({movies, filterTitle, filterRate }) => {
  
  return (
    <div className="container d-flex justify-content-center gap-5 flex-wrap my-3">
      {filterRate
        ? movies
            .filter(
              (movie) =>
                movie.rate === filterRate &&
                movie.title
                  .toUpperCase()
                  .includes(filterTitle.trim().toUpperCase())
            )
            .map((movie) => <MovieCard movie={movie} key={movie.id} />)
        : movies
            .filter((movie) =>
              movie.title
                .toUpperCase()
                .includes(filterTitle.trim().toUpperCase())
            )

            .map((movie) => <MovieCard movie={movie} key={movie.id} />)}
    </div>
  );
};

export default MovieList