const Tenant = require('../models/tenant.model');
const User = require('../models/user.model');
const { getTenantDB } = require('../utils/database');
const { v4: uuidv4 } = require('uuid');

exports.registerTenant = async (req, res) => {
    try {
        const { name, address, contactEmail, contactPhone, licenseNumber, domain, adminEmail, adminPassword } = req.body;

        // 1. Check if tenant already exists (License or Domain)
        const existingTenant = await Tenant.findOne({
            $or: [{ licenseNumber }, { domain }]
        });

        if (existingTenant) {
            return res.status(400).json({ message: 'Tenant with this License or Domain already exists.' });
        }

        // 2. Create Tenant in Core DB
        const tenantId = uuidv4();
        const dbName = `hms_tenant_${tenantId}`;

        const newTenant = new Tenant({
            name,
            address,
            contactEmail,
            contactPhone,
            licenseNumber,
            tenantId,
            domain,
            adminEmail,
            dbName,
            status: 'VERIFIED' // Auto-verify for now for simplicity, or PENDING if email flow is strict
        });

        await newTenant.save();

        // 3. Provision Tenant DB and Create Admin User
        const tenantConn = await getTenantDB(tenantId);
        const TenantUser = tenantConn.model('User', User.schema);

        const adminUser = new TenantUser({
            firstName: 'Admin',
            lastName: 'User',
            email: adminEmail,
            password: adminPassword || 'Admin@123', // Default or provided
            roles: ['HOSPITAL_ADMIN'],
            phone: contactPhone
        });

        await adminUser.save();

        res.status(201).json({
            message: 'Hospital registered successfully.',
            tenant: {
                id: newTenant.tenantId,
                name: newTenant.name,
                domain: newTenant.domain
            }
        });

    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Server Error during registration', error: error.message });
    }
};
