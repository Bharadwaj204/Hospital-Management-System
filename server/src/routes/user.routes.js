const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const { protect, authorize } = require('../middlewares/auth.middleware');

// All routes are protected and require HOSPITAL_ADMIN or SUPER_ADMIN role
router.use(protect);
router.use(authorize('HOSPITAL_ADMIN', 'SUPER_ADMIN'));

router.post('/', userController.createUser);
router.get('/', userController.getUsers);
router.get('/:id', userController.getUserById);
router.put('/:id', userController.updateUser);
router.delete('/:id', userController.deleteUser);

module.exports = router;
