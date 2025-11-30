const User = require('../models/user.model');
const { getTenantDB } = require('../utils/database');

// Helper to get User model for current tenant
const getUserModel = async (req) => {
    return req.tenantConn.model('User', User.schema);
};

exports.createUser = async (req, res) => {
    try {
        const TenantUser = await getUserModel(req);
        const { firstName, lastName, email, password, roles, department, specialization, phone } = req.body;

        const existingUser = await TenantUser.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists.' });
        }

        const newUser = new TenantUser({
            firstName,
            lastName,
            email,
            password, // In real app, generate temp password and email it
            roles,
            department,
            specialization,
            phone
        });

        await newUser.save();

        res.status(201).json({
            message: 'User created successfully',
            user: {
                id: newUser._id,
                firstName: newUser.firstName,
                lastName: newUser.lastName,
                email: newUser.email,
                roles: newUser.roles
            }
        });
    } catch (error) {
        console.error('Create User Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const TenantUser = await getUserModel(req);
        const users = await TenantUser.find().select('-password');
        res.json(users);
    } catch (error) {
        console.error('Get Users Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.getUserById = async (req, res) => {
    try {
        const TenantUser = await getUserModel(req);
        const user = await TenantUser.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        console.error('Get User Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.updateUser = async (req, res) => {
    try {
        const TenantUser = await getUserModel(req);
        const { firstName, lastName, roles, department, specialization, phone, isActive } = req.body;

        const user = await TenantUser.findById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.firstName = firstName || user.firstName;
        user.lastName = lastName || user.lastName;
        user.roles = roles || user.roles;
        user.department = department || user.department;
        user.specialization = specialization || user.specialization;
        user.phone = phone || user.phone;
        if (typeof isActive === 'boolean') user.isActive = isActive;

        await user.save();

        res.json({
            message: 'User updated successfully',
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                roles: user.roles
            }
        });
    } catch (error) {
        console.error('Update User Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};

exports.deleteUser = async (req, res) => {
    try {
        const TenantUser = await getUserModel(req);
        const user = await TenantUser.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Instead of hard delete, we might want to soft delete or just deactivate
        // For now, let's do hard delete as per standard CRUD, but check if it's self
        if (user._id.toString() === req.user.userId) {
            return res.status(400).json({ message: 'Cannot delete yourself.' });
        }

        await TenantUser.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        console.error('Delete User Error:', error);
        res.status(500).json({ message: 'Server Error' });
    }
};
