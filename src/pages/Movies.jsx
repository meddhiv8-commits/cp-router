import React from "react";
import AddMovie from "../components/AddMovie";
import FilterMovies from "../components/FilterMovies";
import MovieList from "../components/MovieList";

const Movies = ({
  add,
  movies,
  resetFilter,
  filterRate,
  setFilterRate,
  filterTitle,
  setFilterTitle,
}) => {
  return (
    <div>
      <AddMovie add={add} />
      <FilterMovies
        resetFilter={resetFilter}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
      />
      <MovieList
        movies={movies}
        filterRate={filterRate}
        filterTitle={filterTitle}
      />
    </div>
  );
};

export default Movies;
