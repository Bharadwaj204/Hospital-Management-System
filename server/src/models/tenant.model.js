const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const tenantSchema = new mongoose.Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    contactEmail: { type: String, required: true },
    contactPhone: { type: String, required: true },
    licenseNumber: { type: String, required: true, unique: true },
    tenantId: { type: String, default: uuidv4, unique: true },
    domain: { type: String, required: true, unique: true }, // Subdomain or custom domain
    adminEmail: { type: String, required: true },
    status: {
        type: String,
        enum: ['PENDING', 'VERIFIED', 'ACTIVE', 'SUSPENDED', 'INACTIVE'],
        default: 'PENDING'
    },
    dbName: { type: String, required: true, unique: true } // Name of the isolated DB
}, { timestamps: true });

module.exports = mongoose.model('Tenant', tenantSchema);
