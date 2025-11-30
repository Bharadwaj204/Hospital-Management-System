const Patient = require('../models/patient.model');
const { getTenantDB } = require('../utils/database');

const getPatientModel = async (req) => {
    return req.tenantConn.model('Patient', Patient.schema);
};

exports.createPatient = async (req, res) => {
    try {
        const TenantPatient = await getPatientModel(req);
        const { firstName, lastName, dateOfBirth, gender, bloodGroup, contactNumber, email, address, emergencyContact, type } = req.body;

        // Generate Patient ID (Simple sequential or UUID based, for now using timestamp suffix for uniqueness)
        // In production, use a counter collection for sequential IDs like P-1001
        const patientId = `P-${Date.now()}`;

        const newPatient = new TenantPatient({
            patientId,
            firstName,
            lastName,
            dateOfBirth,
            gender,
            bloodGroup,
            contactNumber,
            email,
            address,
            emergencyContact,
            type,
            registeredBy: req.user.userId
        });

        await newPatient.save();

        res.status(201).json({
            message: 'Patient registered successfully',
            patient: newPatient
        });
    } catch (error) {
        console.error('Create Patient Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPatients = async (req, res) => {
    try {
        const TenantPatient = await getPatientModel(req);
        const patients = await TenantPatient.find().sort({ createdAt: -1 });
        res.json(patients);
    } catch (error) {
        console.error('Get Patients Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPatientById = async (req, res) => {
    try {
        const TenantPatient = await getPatientModel(req);
        const patient = await TenantPatient.findById(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }
        res.json(patient);
    } catch (error) {
        console.error('Get Patient Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
