const express = require('express');
const { body, param } = require('express-validator');
const { createCrudController } = require('../controllers/crudFactory');
const {
  Skill,
  Project,
  Certification,
  Achievement,
  Education,
} = require('../models/PortfolioModels');
const { authenticateAdmin } = require('../middleware/authMiddleware');
const { handleValidation } = require('../middleware/validate');

function buildCrudRouter(config, validators) {
  const router = express.Router();
  const controller = createCrudController(config);
  const idValidator = [param('id').isMongoId().withMessage('Invalid ID.'), handleValidation];

  router.get('/', controller.list);
  router.get('/:id', idValidator, controller.getById);
  router.post('/', authenticateAdmin, [...validators, handleValidation], controller.create);
  router.put(
    '/:id',
    authenticateAdmin,
    [param('id').isMongoId().withMessage('Invalid ID.'), ...validators, handleValidation],
    controller.update
  );
  router.delete('/:id', authenticateAdmin, idValidator, controller.remove);

  return router;
}

const skillsRouter = buildCrudRouter(
  { Model: Skill, fields: ['name', 'category', 'proficiency', 'display_order'] },
  [
    body('name').trim().notEmpty().withMessage('Skill name is required.'),
    body('category').trim().notEmpty().withMessage('Category is required.'),
    body('proficiency')
      .isInt({ min: 0, max: 100 })
      .withMessage('Proficiency must be between 0 and 100.'),
    body('display_order').optional().isInt({ min: 0 }).toInt(),
  ]
);

const projectsRouter = buildCrudRouter(
  {
    Model: Project,
    fields: [
      'title',
      'summary',
      'description',
      'tech_stack',
      'github_url',
      'live_url',
      'accent_color',
      'featured',
      'display_order',
    ],
  },
  [
    body('title').trim().notEmpty().withMessage('Project title is required.'),
    body('summary').trim().notEmpty().withMessage('Project summary is required.'),
    body('description').trim().notEmpty().withMessage('Project description is required.'),
    body('tech_stack').isArray({ min: 1 }).withMessage('Tech stack must be a non-empty array.'),
    body('github_url').optional({ checkFalsy: true }).isString(),
    body('live_url').optional({ checkFalsy: true }).isString(),
    body('accent_color').optional().isIn(['blue', 'violet', 'cyan']),
    body('featured').optional().isBoolean(),
    body('display_order').optional().isInt({ min: 0 }).toInt(),
  ]
);

const certificationsRouter = buildCrudRouter(
  {
    Model: Certification,
    fields: ['title', 'issuer', 'score', 'issue_date', 'credential_url', 'description', 'display_order'],
  },
  [
    body('title').trim().notEmpty().withMessage('Certification title is required.'),
    body('issuer').trim().notEmpty().withMessage('Issuer is required.'),
    body('score').optional().isString(),
    body('issue_date').optional().isString(),
    body('credential_url').optional({ checkFalsy: true }).isString(),
    body('description').optional().isString(),
    body('display_order').optional().isInt({ min: 0 }).toInt(),
  ]
);

const achievementsRouter = buildCrudRouter(
  {
    Model: Achievement,
    fields: ['title', 'event_name', 'organizer', 'position', 'year', 'description', 'display_order'],
  },
  [
    body('title').trim().notEmpty().withMessage('Achievement title is required.'),
    body('event_name').trim().notEmpty().withMessage('Event name is required.'),
    body('organizer').trim().notEmpty().withMessage('Organizer is required.'),
    body('position').optional().isString(),
    body('year').optional().isString(),
    body('description').optional().isString(),
    body('display_order').optional().isInt({ min: 0 }).toInt(),
  ]
);

const educationRouter = buildCrudRouter(
  {
    Model: Education,
    fields: ['degree', 'institution', 'location', 'period', 'score', 'description', 'display_order'],
  },
  [
    body('degree').trim().notEmpty().withMessage('Degree is required.'),
    body('institution').trim().notEmpty().withMessage('Institution is required.'),
    body('location').optional().isString(),
    body('period').trim().notEmpty().withMessage('Period is required.'),
    body('score').optional().isString(),
    body('description').optional().isString(),
    body('display_order').optional().isInt({ min: 0 }).toInt(),
  ]
);

module.exports = {
  skillsRouter,
  projectsRouter,
  certificationsRouter,
  achievementsRouter,
  educationRouter,
};
