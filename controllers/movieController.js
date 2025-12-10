const db = require('../config/db');

// Get all movies
const getAllMovies = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM movies ORDER BY year DESC');
        res.json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error('Error fetching movies:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// Get single movie by ID
const getMovieById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM movies WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Movie not found'
            });
        }
        
        res.json({
            success: true,
            data: rows[0]
        });
    } catch (error) {
        console.error('Error fetching movie:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// Get reviews for a movie
const getMovieReviews = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query(
            'SELECT * FROM reviews WHERE movie_id = ? ORDER BY created_at DESC',
            [id]
        );
        
        res.json({
            success: true,
            data: rows
        });
    } catch (error) {
        console.error('Error fetching reviews:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

// Add a review for a movie
const addReview = async (req, res) => {
    try {
        const { id } = req.params;
        const { author_name, rating, comment } = req.body;
        
        // Input validation
        if (!rating || rating < 1 || rating > 5) {
            return res.status(400).json({
                success: false,
                message: 'Rating must be between 1 and 5'
            });
        }
        
        if (!comment || comment.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Comment is required'
            });
        }
        
        // Check if movie exists
        const [movieCheck] = await db.query('SELECT id FROM movies WHERE id = ?', [id]);
        if (movieCheck.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Movie not found'
            });
        }
        
        // Insert review
        const [result] = await db.query(
            'INSERT INTO reviews (movie_id, author_name, rating, comment) VALUES (?, ?, ?, ?)',
            [id, author_name || 'Anonymous', rating, comment.trim()]
        );
        
        res.status(201).json({
            success: true,
            message: 'Review added successfully',
            reviewId: result.insertId
        });
    } catch (error) {
        console.error('Error adding review:', error);
        res.status(500).json({
            success: false,
            message: 'Server error'
        });
    }
};

module.exports = {
    getAllMovies,
    getMovieById,
    getMovieReviews,
    addReview
};