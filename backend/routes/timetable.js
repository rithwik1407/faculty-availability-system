// Timetable Routes - API endpoints for timetable and availability queries
const express = require('express');
const router = express.Router();
const timetableController = require('../controllers/timetableController');
const authMiddleware = require('../middleware/auth');

router.post('/', authMiddleware, timetableController.createTimetable);
router.get('/', timetableController.getTimetables);
router.get('/entry/:id', timetableController.getTimetableById);
router.put('/:id', authMiddleware, timetableController.updateTimetable);
router.delete('/:id', authMiddleware, timetableController.deleteTimetable);
router.delete('/', authMiddleware, timetableController.deleteAllTimetables);

router.get('/availability/now', timetableController.getAvailableFacultyNow);
router.get('/availability/query', timetableController.getFacultyAvailability);
router.get('/department/:department', timetableController.getTimetableByDepartment);

router.post('/bulk/import', authMiddleware, timetableController.bulkImportTimetable);

module.exports = router;
