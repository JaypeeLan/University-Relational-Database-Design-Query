const express = require('express');
const rateLimit = require('express-rate-limit');
const authController = require('../controllers/authController');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5
});

router.post('/signup', authController.signup);
router.post('/login', loginLimiter, authController.login);

module.exports = router;
