// Faculty Routes - API endpoints for faculty management
const express = require('express');
const router = express.Router();
const facultyController = require('../controllers/facultyController');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, facultyController.createFaculty);
router.get('/', facultyController.getFaculty);
router.get('/:id', facultyController.getFacultyById);
router.put('/:id', authMiddleware, facultyController.updateFaculty);
router.delete('/:id', authMiddleware, facultyController.deleteFaculty);
router.get('/department/:department', facultyController.getFacultyByDepartment);

module.exports = router;
