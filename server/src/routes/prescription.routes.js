const express = require('express');
const router = express.Router();
const prescriptionController = require('../controllers/prescription.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

router.use(protect);

// Only Doctors can create prescriptions
router.post('/', authorize('DOCTOR'), prescriptionController.createPrescription);

// Doctors, Nurses, Pharmacists, Admin can view
router.get('/', authorize('DOCTOR', 'NURSE', 'PHARMACIST', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), prescriptionController.getPrescriptions);
router.get('/:id', authorize('DOCTOR', 'NURSE', 'PHARMACIST', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), prescriptionController.getPrescriptionById);
router.get('/patient/:patientId', authorize('DOCTOR', 'NURSE', 'PHARMACIST', 'HOSPITAL_ADMIN', 'SUPER_ADMIN'), prescriptionController.getPrescriptionsByPatient);

module.exports = router;
