import React, {useState} from 'react'
import MovieCard from './MovieCard'

function MoviesGrid({movies, watchlist, toggleWatchList}) {
  
  const [searchTerm, setSearchTerm] = useState("")
  const [genre,setGenre] = useState("All Genres")
  const [rating, setRating] = useState("All")

  const handleSearchChange = (e)=>{
    setSearchTerm(e.target.value);
  }

  const handleRatingChange = (e)=>{
    setRating(e.target.value);
  }

  const handleGenreChange = (e)=>{
    setGenre(e.target.value);
  }

  const filterGenre = (movie, genre) => {
    return genre === "All Genres" || genre.toLowerCase() === movie.genre.toLowerCase();
  }
  const filterSearchBar = (movie, searchTerm) => {
    return movie.title.toLowerCase().includes(searchTerm.toLowerCase());
  }
  const filterRating = (movie, rating) => {
    switch (rating){
        case "All":
            return true;
        case "Good":
            return movie.rating>=8;
        case "Ok":
            return movie.rating>=5 && movie.rating<8;
        case "Bad":
            return movie.rating<5;
        default:
            return false;
    }
  }

  const filteredMovies = movies.filter((movie)=>(
    filterGenre(movie,genre) &&
    filterSearchBar(movie, searchTerm) &&
    filterRating(movie, rating)
  ));

  return (
    <div>
      <input
        type="text"
        placeholder="Search movies..."
        className="search-input"
        value={searchTerm}
        onChange={handleSearchChange}
      />
      <div className="filter-bar">
        <div className="filter-slot">
          <label>Genre</label>
          <select className='filter-dropdown' onChange={handleGenreChange}>
            <option>All Genres</option>
            <option>Action</option>
            <option>Drama</option>
            <option>Fantasy</option>
            <option>Horror</option>
          </select>
        </div>
        <div className="filter-slot">
          <label>Rating</label>
          <select className='filter-dropdown' onChange={handleRatingChange}>
            <option>All</option>
            <option>Good</option>
            <option>Ok</option>
            <option>Bad</option>
          </select>
        </div>
      </div>
      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard movie={movie} key={movie.id} toggleWatchList={toggleWatchList} isWatchListed={watchlist.includes(movie.id)}/>
        ))}
      </div>
    </div>
  );
}

export default MoviesGrid