const Prescription = require('../models/prescription.model');
const Patient = require('../models/patient.model');
const { getTenantDB } = require('../utils/database');

const getModel = async (req, modelName, schema) => {
    return req.tenantConn.model(modelName, schema);
};

exports.createPrescription = async (req, res) => {
    try {
        const TenantPrescription = await getModel(req, 'Prescription', Prescription.schema);
        const TenantPatient = await getModel(req, 'Patient', Patient.schema);

        const { patientId, diagnosis, medicines, notes } = req.body;

        // Verify patient exists
        const patient = await TenantPatient.findById(patientId);
        if (!patient) {
            return res.status(404).json({ message: 'Patient not found' });
        }

        const prescriptionId = `RX-${Date.now()}`;

        const newPrescription = new TenantPrescription({
            prescriptionId,
            patientId,
            doctorId: req.user.userId,
            diagnosis,
            medicines,
            notes
        });

        await newPrescription.save();

        res.status(201).json({
            message: 'Prescription created successfully',
            prescription: newPrescription
        });
    } catch (error) {
        console.error('Create Prescription Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPrescriptions = async (req, res) => {
    try {
        const TenantPrescription = await getModel(req, 'Prescription', Prescription.schema);
        // Populate patient and doctor details if needed (requires registering models on the connection)
        // For simplicity, we'll just return the IDs or basic population if models are registered

        const prescriptions = await TenantPrescription.find()
            .sort({ createdAt: -1 })
            .populate('patientId', 'firstName lastName patientId')
            .populate('doctorId', 'firstName lastName');

        res.json(prescriptions);
    } catch (error) {
        console.error('Get Prescriptions Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPrescriptionById = async (req, res) => {
    try {
        const TenantPrescription = await getModel(req, 'Prescription', Prescription.schema);
        const prescription = await TenantPrescription.findById(req.params.id)
            .populate('patientId', 'firstName lastName patientId')
            .populate('doctorId', 'firstName lastName');

        if (!prescription) {
            return res.status(404).json({ message: 'Prescription not found' });
        }
        res.json(prescription);
    } catch (error) {
        console.error('Get Prescription Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getPrescriptionsByPatient = async (req, res) => {
    try {
        const TenantPrescription = await getModel(req, 'Prescription', Prescription.schema);
        const prescriptions = await TenantPrescription.find({ patientId: req.params.patientId })
            .sort({ createdAt: -1 })
            .populate('doctorId', 'firstName lastName');

        res.json(prescriptions);
    } catch (error) {
        console.error('Get Patient Prescriptions Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
