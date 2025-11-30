const User = require('../models/user.model');
const Tenant = require('../models/tenant.model');
const { getTenantDB } = require('../utils/database');
const jwt = require('jsonwebtoken');

const generateToken = (user, tenantId) => {
    return jwt.sign(
        {
            userId: user._id,
            tenantId: tenantId,
            roles: user.roles,
            email: user.email
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );
};

exports.login = async (req, res) => {
    try {
        const { email, password, tenantId } = req.body;

        if (!tenantId) {
            return res.status(400).json({ message: 'Tenant ID is required.' });
        }

        // 1. Verify Tenant exists
        const tenant = await Tenant.findOne({ tenantId });
        if (!tenant) {
            return res.status(404).json({ message: 'Tenant not found.' });
        }

        if (tenant.status !== 'ACTIVE' && tenant.status !== 'VERIFIED') {
            return res.status(403).json({ message: 'Tenant is not active.' });
        }

        // 2. Connect to Tenant DB
        const tenantConn = await getTenantDB(tenantId);
        const TenantUser = tenantConn.model('User', User.schema);

        // 3. Find User
        const user = await TenantUser.findOne({ email });
        if (!user) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // 4. Check Password
        const isMatch = await user.checkPassword(password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials.' });
        }

        // 5. Generate Token
        const token = generateToken(user, tenantId);

        // 6. Update Last Login
        user.lastLogin = new Date();
        await user.save();

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                roles: user.roles
            }
        });

    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server Error during login' });
    }
};
