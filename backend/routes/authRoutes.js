const express = require('express');
const { body } = require('express-validator');
const { login, getCurrentAdmin, changePassword } = require('../controllers/authController');
const { authenticateAdmin } = require('../middleware/authMiddleware');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.post(
  '/login',
  [
    body('identifier').trim().notEmpty().withMessage('Username or email is required.'),
    body('password').notEmpty().withMessage('Password is required.'),
    handleValidation,
  ],
  login
);

router.get('/me', authenticateAdmin, getCurrentAdmin);

router.put(
  '/password',
  authenticateAdmin,
  [
    body('currentPassword').notEmpty().withMessage('Current password is required.'),
    body('newPassword')
      .isLength({ min: 8 })
      .withMessage('New password must be at least 8 characters long.'),
    handleValidation,
  ],
  changePassword
);

module.exports = router;
