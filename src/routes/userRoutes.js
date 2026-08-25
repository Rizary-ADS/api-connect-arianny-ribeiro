const express = require('express');

const router = express.Router();

const {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
} = require('../controllers/userController');

// GET /users
router.get('/users', getUsers);

// POST /users
router.post('/users', createUser);

// GET /users/:id
router.get('/users/:id', getUserById);

// PUT /users/:id
router.put('/users/:id', updateUser);

// DELETE /users/:id
router.delete('/users/:id', deleteUser);

module.exports = router;