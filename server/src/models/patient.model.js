const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    patientId: { type: String, required: true, unique: true }, // e.g., TENANT-P-1001
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    gender: { type: String, enum: ['MALE', 'FEMALE', 'OTHER'], required: true },
    bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
    contactNumber: { type: String, required: true },
    email: { type: String },
    address: { type: String, required: true },
    emergencyContact: {
        name: { type: String },
        relation: { type: String },
        phone: { type: String }
    },
    type: { type: String, enum: ['OPD', 'IPD'], default: 'OPD' },
    registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Doctor or Receptionist
}, { timestamps: true });

module.exports = mongoose.model('Patient', patientSchema);
