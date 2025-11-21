// Auth Routes - API endpoints for authentication
const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post('/init-admin', authController.initializeAdmin);

module.exports = router;
