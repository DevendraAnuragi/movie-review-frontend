// src/pages/MovieDetails.js

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import ReviewForm from '../ReviewForm'; 
const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Movie details fetch karein
                const movieResponse = await axios.get(`http://localhost:5000/api/movies/${id}`);
                setMovie(movieResponse.data);

                // Reviews fetch karein
                const reviewsResponse = await axios.get(`http://localhost:5000/api/movies/${id}/reviews`);
                setReviews(reviewsResponse.data);
            } catch (err) {
                console.error("Error fetching data:", err);
                setError("Could not fetch movie details or reviews.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    if (loading) return <div>Loading movie details...</div>;
    if (error) return <div>{error}</div>;
    if (!movie) return <div>Movie not found.</div>;

    return (
        <div style={{ padding: '20px' }}>
            <h1>{movie.title} ({movie.releaseYear})</h1>
            <p><strong>Director:</strong> {movie.director}</p>
            <p><strong>Synopsis:</strong> {movie.synopsis}</p>
            <p><strong>Genre:</strong> {movie.genre.join(', ')}</p>
            <p><strong>Cast:</strong> {movie.cast.join(', ')}</p>
            <p><strong>Average Rating:</strong> {movie.averageRating.toFixed(1)} / 5</p>
            <img src={movie.posterUrl} alt={movie.title} style={{ maxWidth: '300px' }} />
            
            <ReviewForm />

            <h2>Reviews</h2>
            {reviews.length > 0 ? (
                reviews.map(review => (
                    <div key={review._id} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
                        <p><strong>Rating:</strong> {review.rating} / 5</p>
                        <p><strong>User:</strong> {review.userId.username}</p>
                        <p>{review.reviewText}</p>
                    </div>
                ))
            ) : (
                <p>No reviews yet. Be the first to write one!</p>
            )}
        </div>
    );
};

export default MovieDetails;