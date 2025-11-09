const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');

// Only logged-in users can use AI feature
router.post('/cover-letter', authMiddleware, aiController.generateCoverLetter);

module.exports = router;
