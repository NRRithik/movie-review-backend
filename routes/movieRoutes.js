const express = require('express');
const router = express.Router();
const {
    getAllMovies,
    getMovieById,
    getMovieReviews,
    addReview
} = require('../controllers/movieController');

// Movie routes
router.get('/movies', getAllMovies);
router.get('/movies/:id', getMovieById);

// Review routes
router.get('/movies/:id/reviews', getMovieReviews);
router.post('/movies/:id/reviews', addReview);

module.exports = router;