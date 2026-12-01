const mongoose = require('mongoose');

const baseOptions = {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' },
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_, ret) => {
      ret.id = ret._id.toString();
      delete ret._id;
      return ret;
    },
  },
};

const adminSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password_hash: { type: String, required: true },
  },
  baseOptions
);

const aboutSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true },
    hero_heading: { type: String, required: true },
    hero_subtitle: { type: String, required: true },
    hero_intro: { type: String, required: true },
    interests: { type: [String], default: [] },
    bio: { type: String, required: true },
    education_degree: { type: String, required: true },
    college: { type: String, required: true },
    cgpa: { type: String, required: true },
    location: { type: String, required: true },
    current_status: { type: String, required: true },
    github_url: { type: String, default: '' },
    linkedin_url: { type: String, default: '' },
    email: { type: String, default: '' },
  },
  baseOptions
);

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    location: { type: String, default: '' },
    period: { type: String, required: true },
    score: { type: String, default: '' },
    description: { type: String, default: '' },
    display_order: { type: Number, default: 0 },
  },
  baseOptions
);

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    proficiency: { type: Number, required: true, min: 0, max: 100, default: 80 },
    display_order: { type: Number, default: 0 },
  },
  baseOptions
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    summary: { type: String, required: true },
    description: { type: String, required: true },
    tech_stack: { type: [String], default: [] },
    github_url: { type: String, default: '' },
    live_url: { type: String, default: '' },
    accent_color: { type: String, enum: ['blue', 'violet', 'cyan'], default: 'blue' },
    featured: { type: Boolean, default: true },
    display_order: { type: Number, default: 0 },
  },
  baseOptions
);

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    score: { type: String, default: '' },
    issue_date: { type: String, default: '' },
    credential_url: { type: String, default: '' },
    description: { type: String, default: '' },
    display_order: { type: Number, default: 0 },
  },
  baseOptions
);

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    event_name: { type: String, required: true },
    organizer: { type: String, required: true },
    position: { type: String, default: '' },
    year: { type: String, default: '' },
    description: { type: String, default: '' },
    display_order: { type: Number, default: 0 },
  },
  baseOptions
);

const contactMessageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    is_read: { type: Boolean, default: false },
  },
  baseOptions
);

module.exports = {
  Admin: mongoose.model('Admin', adminSchema),
  AboutInfo: mongoose.model('AboutInfo', aboutSchema),
  Education: mongoose.model('Education', educationSchema),
  Skill: mongoose.model('Skill', skillSchema),
  Project: mongoose.model('Project', projectSchema),
  Certification: mongoose.model('Certification', certificationSchema),
  Achievement: mongoose.model('Achievement', achievementSchema),
  ContactMessage: mongoose.model('ContactMessage', contactMessageSchema),
};
