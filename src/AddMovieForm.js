// src/AddMovieForm.js

import React, { useState } from 'react';
import axios from 'axios';

function AddMovieForm() {
  const [formData, setFormData] = useState({
    title: '',
    releaseYear: '',
    director: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/movies', formData);
      alert('Movie added successfully!');
      setFormData({ title: '', releaseYear: '', director: '' }); 
    } catch (error) {
      alert('Failed to add movie.');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px' }}>
      <h2>Add New Movie</h2>
      <input name="title" value={formData.title} onChange={handleChange} placeholder="Title" required />
      <input name="releaseYear" value={formData.releaseYear} onChange={handleChange} placeholder="Release Year" type="number" />
      <input name="director" value={formData.director} onChange={handleChange} placeholder="Director" />
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;