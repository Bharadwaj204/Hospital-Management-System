const User = require('../models/user.model');
const Patient = require('../models/patient.model');
const { getTenantDB } = require('../utils/database');

const getModel = async (req, modelName, schema) => {
    return req.tenantConn.model(modelName, schema);
};

exports.getStats = async (req, res) => {
    try {
        const TenantUser = await getModel(req, 'User', User.schema);
        const TenantPatient = await getModel(req, 'Patient', Patient.schema);

        const totalPatients = await TenantPatient.countDocuments();
        const totalDoctors = await TenantUser.countDocuments({ roles: 'DOCTOR' });
        const totalStaff = await TenantUser.countDocuments();

        // Mocking appointments for now as we don't have the module yet
        const appointmentsToday = Math.floor(Math.random() * 10);

        res.json({
            totalPatients,
            totalDoctors,
            totalStaff,
            appointmentsToday
        });
    } catch (error) {
        console.error('Get Stats Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
