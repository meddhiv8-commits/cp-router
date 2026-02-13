import React, { useState } from "react";
import Navigation from "./components/Navigation";
import { moviesData } from "./Data.js";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Contact from "./pages/Contact.jsx";
import ErrorPage from "./pages/ErrorPage.jsx";
import Movies from "./pages/Movies.jsx";
import Description from "./pages/Description.jsx";
import Trailer from "./pages/Trailer.jsx";

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const resetFilter = () => {
    setFilterTitle("");
    setFilterRate(0);
  };
  const add = (newMovie) => {
    setMovies([newMovie, ...movies]);
  };

  return (
    <div>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/movies"
          element={
            <Movies
              add={add}
              resetFilter={resetFilter}
              filterRate={filterRate}
              setFilterRate={setFilterRate}
              filterTitle={filterTitle}
              setFilterTitle={setFilterTitle}
              movies={movies}
            />
          }
        />
        <Route path="/contact" element={<Contact />} />
        <Route path="/*" element={<ErrorPage />} />
        <Route path="/description/:id" element={ <Description /> } />
        <Route path="/trailer/:id" element={ <Trailer /> } />
      </Routes>
    </div>
  );
};

export default App;
