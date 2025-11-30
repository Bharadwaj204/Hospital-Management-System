const jwt = require('jsonwebtoken');
const { getTenantDB } = require('../utils/database');
const User = require('../models/user.model');

exports.protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // Contains userId, tenantId, roles

        // Inject Tenant DB Connection into Request
        const tenantConn = await getTenantDB(decoded.tenantId);
        const TenantUser = tenantConn.model('User', User.schema);

        // Optional: Fetch full user object if needed, or just trust token
        const user = await TenantUser.findById(decoded.userId).select('-password');
        if (!user) {
            return res.status(401).json({ message: 'User not found in tenant context' });
        }

        req.currentUser = user; // Full user object
        req.tenantConn = tenantConn; // DB Connection for this request

        next();
    } catch (error) {
        console.error('Auth Middleware Error:', error);
        res.status(401).json({ message: 'Not authorized, token failed' });
    }
};

exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user.roles.some(role => roles.includes(role))) {
            return res.status(403).json({ message: 'User role is not authorized to access this route' });
        }
        next();
    };
};
