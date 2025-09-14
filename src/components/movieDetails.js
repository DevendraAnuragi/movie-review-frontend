import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const MovieDetails = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [review, setReview] = useState({ rating: 0, comment: '' });
    const [submitStatus, setSubmitStatus] = useState('');

    useEffect(() => {
        const fetchMovie = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/movies/${id}`);
                setMovie(res.data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setError('Failed to fetch movie details.');
                setLoading(false);
            }
        };
        fetchMovie();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        setSubmitStatus('Submitting...');
        const token = localStorage.getItem('token');

        if (!token) {
            setSubmitStatus('Please login to submit a review.');
            return;
        }

        try {
            await axios.post(
                `http://localhost:5000/api/movies/${id}/reviews`,
                review,
                {
                    headers: {
                        'x-auth-token': token
                    }
                }
            );
            setSubmitStatus('Review submitted successfully!');
            setReview({ rating: 0, comment: '' }); // Reset the form
            // Re-fetch movie details to show the new review
            const res = await axios.get(`http://localhost:5000/api/movies/${id}`);
            setMovie(res.data);

        } catch (err) {
            console.error(err);
            if (err.response && err.response.data) {
                setSubmitStatus(`Error: ${err.response.data.message}`);
            } else {
                setSubmitStatus('Error submitting review.');
            }
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading movie details...</div>;
    }

    if (error) {
        return <div className="text-center mt-5 text-danger">{error}</div>;
    }

    return (
        <div className="container mt-5">
            {movie && (
                <div className="card mb-3 shadow-sm">
                    <div className="row g-0">
                        <div className="col-md-4">
                            <img
                                src={movie.posterUrl && movie.posterUrl.length > 0 ? movie.posterUrl : 'https://dummyimage.com/250x350/000/fff&text=No+Poster'}
                                className="img-fluid rounded-start"
                                alt={movie.title}
                            />
                        </div>
                        <div className="col-md-8">
                            <div className="card-body">
                                <h1 className="card-title">{movie.title}</h1>
                                <p className="card-text"><strong>Director:</strong> {movie.director}</p>
                                <p className="card-text"><strong>Release Year:</strong> {movie.releaseYear}</p>
                                <p className="card-text"><strong>Genre:</strong> {movie.genre.join(', ')}</p>
                                <p className="card-text"><strong>Cast:</strong> {movie.cast.join(', ')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            <div className="mt-5">
                <h3>Leave a Review</h3>
                <p className="text-info">{submitStatus}</p>
                <form onSubmit={handleReviewSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Rating</label>
                        <select
                            className="form-select"
                            value={review.rating}
                            onChange={(e) => setReview({ ...review, rating: Number(e.target.value) })}
                        >
                            <option value="0">Select rating...</option>
                            <option value="1">1 - Terrible</option>
                            <option value="2">2 - Poor</option>
                            <option value="3">3 - Fair</option>
                            <option value="4">4 - Good</option>
                            <option value="5">5 - Excellent</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Comment</label>
                        <textarea
                            className="form-control"
                            rows="3"
                            value={review.comment}
                            onChange={(e) => setReview({ ...review, comment: e.target.value })}
                        ></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary">Submit Review</button>
                </form>
            </div>

            <div className="mt-5">
                <h3>Reviews</h3>
                {movie && movie.reviews && movie.reviews.length > 0 ? (
                    movie.reviews.map((review, index) => (
                        <div className="card mb-3" key={index}>
                            <div className="card-body">
                                <p className="card-text"><strong>Rating:</strong> {review.rating} / 5</p>
                                <p className="card-text"><strong>Comment:</strong> {review.comment}</p>
                                <p className="card-text"><small className="text-muted">Reviewed on: {new Date(review.createdAt).toLocaleDateString()}</small></p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p>No reviews yet. Be the first to review this movie!</p>
                )}
            </div>
        </div>
    );
};

export default MovieDetails;