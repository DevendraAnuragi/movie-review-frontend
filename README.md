# Movie Review App

A full-stack movie review application built with the MERN stack (MongoDB, Express, React, Node.js). Users can browse a list of movies, view detailed information about each movie, and submit their own ratings and reviews.

## 🚀 Features

* **User Authentication:** Secure user registration and login.
* **Movie Listings:** Browse a list of all movies with search functionality.
* **Movie Details:** View detailed information including title, director, cast, and year.
* **Review System:** Users can submit ratings and comments for movies.
* **Responsive Design:** A user-friendly interface that works on all devices.


## 🛠️ Setup and Installation

### Prerequisites
Make sure you have the following installed on your system:
* Node.js (v14 or higher)
* npm
* MongoDB

### 1. Backend Setup
1.  Navigate to the `movie-review-backend` directory.
    ```bash
    cd movie-review-backend
    ```
2.  Install the backend dependencies.
    ```bash
    npm install
    ```
3.  Create a `.env` file in the root of the backend directory and add the required environment variables (see **Environment Variables** section below).
4.  Start the backend server.
    ```bash
    npm start
    ```
    The server will run on `http://localhost:5000`.

### 2. Frontend Setup
1.  Open a new terminal and navigate to the `movie-review-frontend` directory.
    ```bash
    cd movie-review-frontend
    ```
2.  Install the frontend dependencies.
    ```bash
    npm install
    ```
3.  Start the frontend development server.
    ```bash
    npm start
    ```
    The application will open in your browser at `http://localhost:3000`.

## 📜 API Documentation

All API endpoints are prefixed with `/api`.

| Endpoint                 | Method | Description                         |
|--------------------------|--------|-------------------------------------|
| `/api/auth/register`     | `POST`   | Register a new user                 |
| `/api/auth/login`        | `POST`   | Log in a user                       |
| `/api/movies`            | `GET`    | Get all movies or search by title   |
| `/api/movies/:id`        | `GET`    | Get details for a specific movie    |
| `/api/movies/:id/reviews`| `POST`   | Submit a review for a movie         |
| `/api/movies`            | `POST`   | Add a new movie (protected route)   |

## 💾 Database Setup

This project uses **MongoDB**. Make sure your MongoDB instance is running. The connection URI should be specified in your backend's `.env` file.

## 🔑 Environment Variables

Create a file named `.env` in your backend directory with the following variables: