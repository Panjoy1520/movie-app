import React from "react";
import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";

function Favourites() {
  const { favorites } = useMovieContext();

  if (favorites) {
    return (
      <div>
        <h2 className="favorites">
          Your favorites</h2>
      <div className="movie-grid">
        {favorites.map((movie) => (
          <MovieCard movie={movie} key={movie.id} />
        ))}
      </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>No Favourites here yet ...</h2>
      <p>Start adding movies to your favourites to see them here </p>
    </div>
  );
}

export default Favourites;
