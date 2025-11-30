const express = require('express');
const router = express.Router();
const patientController = require('../controllers/patient.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

router.use(protect);

// Receptionists and Doctors can register patients
router.post('/', authorize('RECEPTIONIST', 'DOCTOR', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), patientController.createPatient);

// Doctors, Nurses, Receptionists can view patients
router.get('/', authorize('RECEPTIONIST', 'DOCTOR', 'NURSE', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), patientController.getPatients);
router.get('/:id', authorize('RECEPTIONIST', 'DOCTOR', 'NURSE', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), patientController.getPatientById);

module.exports = router;
