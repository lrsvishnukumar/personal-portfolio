const express = require('express');
const { body, param } = require('express-validator');
const {
  submitMessage,
  listMessages,
  toggleReadStatus,
  deleteMessage,
} = require('../controllers/contactController');
const { authenticateAdmin } = require('../middleware/authMiddleware');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.post(
  '/',
  [
    body('name').trim().isLength({ min: 2, max: 120 }).withMessage('Name must be 2–120 characters.'),
    body('email').trim().isEmail().withMessage('Please enter a valid email address.'),
    body('subject')
      .trim()
      .isLength({ min: 2, max: 200 })
      .withMessage('Subject must be 2–200 characters.'),
    body('message')
      .trim()
      .isLength({ min: 5, max: 5000 })
      .withMessage('Message must be at least 5 characters.'),
    handleValidation,
  ],
  submitMessage
);

router.get('/', authenticateAdmin, listMessages);

router.patch(
  '/:id/read',
  authenticateAdmin,
  [
    param('id').isMongoId().withMessage('Invalid message ID.'),
    body('is_read').isBoolean().withMessage('is_read must be a boolean.'),
    handleValidation,
  ],
  toggleReadStatus
);

router.delete(
  '/:id',
  authenticateAdmin,
  [param('id').isMongoId().withMessage('Invalid message ID.'), handleValidation],
  deleteMessage
);

module.exports = router;
