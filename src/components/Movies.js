import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const url = searchQuery
                    ? `http://localhost:5000/api/movies?title=${searchQuery}`
                    : 'http://localhost:5000/api/movies';
                
                const res = await axios.get(url);
                setMovies(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch movies.');
                setLoading(false);
            }
        };

        const timer = setTimeout(() => {
            fetchMovies();
        }, 500); // Wait for 500ms before fetching to prevent too many requests

        // Cleanup function to clear the timer
        return () => clearTimeout(timer);
    }, [searchQuery]); // The effect will run whenever searchQuery changes

    if (loading) {
        return <div className="text-center mt-5">Loading movies...</div>;
    }

    if (error) {
        return <div className="text-center mt-5 text-danger">{error}</div>;
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">All Movies</h2>
            
            {/* Search Bar UI */}
            <div className="input-group mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search movies by title..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className="row">
                {movies.map((movie) => (
                    <div key={movie._id} className="col-md-3 mb-4">
                        <div className="card h-100 shadow-sm">
                            <Link to={`/movies/${movie._id}`}>
                                <img
                                    src={movie.posterUrl && movie.posterUrl.length > 0 ? movie.posterUrl : 'https://dummyimage.com/250x350/000/fff&text=No+Poster'}
                                    className="card-img-top"
                                    alt={movie.title}
                                />
                            </Link>
                            <div className="card-body d-flex flex-column">
                                <h5 className="card-title text-truncate">{movie.title}</h5>
                                <p className="card-text text-muted">{movie.releaseYear}</p>
                                <div className="mt-auto">
                                    <Link to={`/movies/${movie._id}`} className="btn btn-primary btn-sm w-100">
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Movies;