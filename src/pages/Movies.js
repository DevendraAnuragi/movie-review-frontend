// src/pages/Movies.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Movies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState(''); 

    useEffect(() => {
        const fetchMovies = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/movies?query=${searchTerm}`);
                setMovies(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching movies:", err);
                setError("Could not fetch movies.");
                setLoading(false);
            }
        };

        const timerId = setTimeout(() => {
            fetchMovies();
        }, 500); 

        return () => clearTimeout(timerId); 
    }, [searchTerm]); 

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h2>Movies</h2>
            <input
                type="text"
                placeholder="Search movies by title..."
                value={searchTerm}
                onChange={handleSearchChange}
                style={{ marginBottom: '20px', width: '300px', padding: '10px' }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {movies.length > 0 ? (
                    movies.map(movie => (
                        <div key={movie._id} style={{ border: '1px solid #ccc', padding: '10px', width: '200px' }}>
                            <img src={movie.posterUrl} alt={movie.title} style={{ width: '100%', height: 'auto' }} />
                            <h3>{movie.title}</h3>
                            <p>{movie.releaseYear}</p>
                            <Link to={`/movies/${movie._id}`}>View Details</Link>
                        </div>
                    ))
                ) : (
                    <p>No movies found.</p>
                )}
            </div>
        </div>
    );
};

export default Movies;