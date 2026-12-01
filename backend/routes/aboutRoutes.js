const express = require('express');
const { body } = require('express-validator');
const { getAbout, updateAbout } = require('../controllers/aboutController');
const { authenticateAdmin } = require('../middleware/authMiddleware');
const { handleValidation } = require('../middleware/validate');

const router = express.Router();

router.get('/', getAbout);

router.put(
  '/',
  authenticateAdmin,
  [
    body('full_name').trim().notEmpty().withMessage('Full name is required.'),
    body('hero_heading').trim().notEmpty().withMessage('Hero heading is required.'),
    body('hero_subtitle').trim().notEmpty().withMessage('Hero subtitle is required.'),
    body('hero_intro').trim().notEmpty().withMessage('Hero intro is required.'),
    body('bio').trim().notEmpty().withMessage('Bio is required.'),
    body('education_degree').trim().notEmpty().withMessage('Education degree is required.'),
    body('college').trim().notEmpty().withMessage('College is required.'),
    body('cgpa').trim().notEmpty().withMessage('CGPA is required.'),
    body('location').trim().notEmpty().withMessage('Location is required.'),
    body('current_status').trim().notEmpty().withMessage('Current status is required.'),
    body('interests').optional().isArray().withMessage('Interests must be an array.'),
    body('email').optional({ checkFalsy: true }).isEmail().withMessage('Invalid email address.'),
    handleValidation,
  ],
  updateAbout
);

module.exports = router;
