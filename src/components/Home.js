import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/movies');
                setMovies(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch movies.');
                setLoading(false);
            }
        };

        fetchMovies();
    }, []);

    if (loading) {
        return <div className="text-center mt-5">Loading trending movies...</div>;
    }

    if (error) {
        return <div className="text-center mt-5 text-danger">{error}</div>;
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">Trending Movies</h2>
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

export default Home;