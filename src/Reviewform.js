// src/ReviewForm.js

import React, { useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function ReviewForm() {
  const { id } = useParams(); // URL se movie ID lenge
  const [rating, setRating] = useState(0);
  const [reviewText, setReviewText] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // ✅ review data ko protected backend route par bhejte hain
      const response = await axios.post(
        `http://localhost:5000/api/movies/${id}/reviews`,
        { rating, reviewText }
      );
      console.log('Review submitted:', response.data);
      alert('Review submitted successfully!');
      // Form ko reset karein
      setRating(0);
      setReviewText('');
    } catch (error) {
      alert('Failed to submit review. Please log in.');
      console.error('Error submitting review:', error);
    }
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Write a Review</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Rating (1-5):</label>
          <input
            type="number"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
            min="1"
            max="5"
            required
          />
        </div>
        <div>
          <label>Review:</label>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            required
          />
        </div>
        <button type="submit">Submit Review</button>
      </form>
    </div>
  );
}

export default ReviewForm;