// src/pages/Home.js

import React from 'react';
import AddMovieForm from '../AddMovieForm'; 
import MovieList from '../MovieList'; 

const Home = () => {
  return (
    <div>
      <h2>Welcome to Movie Review Platform</h2>
      <AddMovieForm /> {}
      ---
      <MovieList /> {}
    </div>
  );
};

export default Home;