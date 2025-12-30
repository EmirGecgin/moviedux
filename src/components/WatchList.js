import React from 'react';
import MovieCard from './MovieCard';

function WatchList({movies, watchlist, toggleWatchList}) {
  return (
    <div>
        <h1 className='title'>Your WatchList</h1>
        <div className='watchlist'>
            {
                watchlist.map(id => {
                    const movie = movies.find(movie => movie.id === id);
                    return <MovieCard movie={movie} isWatchListed={true} toggleWatchList={toggleWatchList}/>
                })
            }
        </div>
    </div>
  )
}

export default WatchList