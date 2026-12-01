require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB, mongoose } = require('../config/db');
const {
  Admin,
  AboutInfo,
  Education,
  Skill,
  Project,
  Certification,
  Achievement,
} = require('../models/PortfolioModels');

async function seed() {
  await connectDB();

  // 1. Seed Admin User
  const adminUsername = process.env.ADMIN_USERNAME || 'admin';
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  const existingAdmin = await Admin.findOne({
    $or: [{ username: adminUsername }, { email: adminEmail }],
  });

  if (!existingAdmin) {
    const password_hash = await bcrypt.hash(adminPassword, 12);
    await Admin.create({ username: adminUsername, email: adminEmail, password_hash });
    console.log(`Seeded admin user: ${adminUsername}`);
  } else {
    console.log('Admin user already exists, skipping.');
  }

  // 2. Seed About Info
  if ((await AboutInfo.countDocuments()) === 0) {
    await AboutInfo.create({
      full_name: 'Vishnu Kumar L S',
      hero_heading: 'Building Digital Experiences Through Code.',
      hero_subtitle:
        'Third-Year Information Technology Student | Full Stack Developer | Tech Enthusiast',
      hero_intro:
        'Crafting scalable web applications, clean architectures, and intuitive user interfaces with modern full-stack technologies.',
      interests: [
        'Full-Stack Web Development',
        'Software Architecture',
        'Network Privacy & Security',
        'Applied AI & LLMs',
        'Problem Solving',
      ],
      bio: "I'm Vishnu Kumar L S, a third-year Information Technology student passionate about software development, problem-solving, and emerging technologies. I enjoy building practical applications and exploring modern technologies to create meaningful digital solutions.",
      education_degree: 'B.Tech Information Technology',
      college: 'Velammal Engineering College',
      cgpa: '8.56/10',
      location: 'Chennai, India',
      current_status: 'Student',
      github_url: 'https://github.com/vishnukumar-ls',
      linkedin_url: 'https://www.linkedin.com/in/vishnukumar-ls-733702353/',
      email: 'vishnukumar.ls@example.com',
    });
    console.log('Seeded about_info.');
  }

  // 3. Seed Education
  if ((await Education.countDocuments()) === 0) {
    await Education.insertMany([
      {
        degree: 'B.Tech in Information Technology',
        institution: 'Velammal Engineering College',
        location: 'Chennai, India',
        period: '2024 – 2028 (Third Year)',
        score: 'CGPA: 8.56 / 10',
        description:
          'Focused on Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Computer Networks, and Full-Stack Web Engineering.',
        display_order: 1,
      },
      {
        degree: 'Higher Secondary Education (Class XII)',
        institution: 'Higher Secondary School',
        location: 'Chennai, India',
        period: '2022 – 2024',
        score: 'Computer Science Stream',
        description:
          'Built foundational proficiency in programming logic, mathematics, and analytical problem-solving.',
        display_order: 2,
      },
    ]);
    console.log('Seeded education.');
  }

  // 4. Seed Skills
  if ((await Skill.countDocuments()) === 0) {
    await Skill.insertMany([
      { name: 'Java', category: 'Programming', proficiency: 88, display_order: 1 },
      { name: 'JavaScript', category: 'Programming', proficiency: 86, display_order: 2 },
      { name: 'Python', category: 'Programming', proficiency: 82, display_order: 3 },
      { name: 'C', category: 'Programming', proficiency: 80, display_order: 4 },
      { name: 'HTML', category: 'Frontend', proficiency: 92, display_order: 5 },
      { name: 'CSS', category: 'Frontend', proficiency: 88, display_order: 6 },
      { name: 'React.js', category: 'Frontend', proficiency: 85, display_order: 7 },
      { name: 'Node.js', category: 'Backend', proficiency: 84, display_order: 8 },
      { name: 'Express.js', category: 'Backend', proficiency: 82, display_order: 9 },
      { name: 'MySQL', category: 'Database', proficiency: 85, display_order: 10 },
      { name: 'MongoDB', category: 'Database', proficiency: 78, display_order: 11 },
      { name: 'Git', category: 'Tools', proficiency: 86, display_order: 12 },
      { name: 'GitHub', category: 'Tools', proficiency: 88, display_order: 13 },
      { name: 'VS Code', category: 'Tools', proficiency: 92, display_order: 14 },
    ]);
    console.log('Seeded skills.');
  }

  // 5. Seed Projects
  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      {
        title: 'Privacy-Focused Communication Network (TOR)',
        summary:
          'An onion-routing inspired anonymous communication architecture designed to protect metadata and message confidentiality across multi-hop relays.',
        description:
          'Implemented a multi-layered encrypted relay simulation inspired by The Onion Router (TOR). Messages are wrapped in sequential cryptographic layers so each intermediate node only knows its immediate predecessor and successor, preventing end-to-end traffic correlation while demonstrating secure socket communication and key exchange.',
        tech_stack: ['Python', 'Socket Programming', 'Cryptography', 'Networking'],
        github_url: 'https://github.com/vishnukumar-ls',
        live_url: '',
        accent_color: 'cyan',
        featured: true,
        display_order: 1,
      },
      {
        title: 'ATM Management System using Object-Oriented Programming',
        summary:
          'A modular banking and ATM simulation built on strict OOP principles with account authentication, transaction ledgers, and balance integrity.',
        description:
          'Designed and developed a console and data-backed ATM Management System applying encapsulation, inheritance, polymorphism, and abstraction. Supports PIN verification, deposits, withdrawals, mini-statements, and fund transfers with clean separation of domain entities and service layers.',
        tech_stack: ['Java', 'OOP', 'MySQL', 'JDBC'],
        github_url: 'https://github.com/vishnukumar-ls',
        live_url: '',
        accent_color: 'blue',
        featured: true,
        display_order: 2,
      },
      {
        title: 'SwiftLink – Recharge and Billing Management System',
        summary:
          'A full-stack telecom recharge, plan management, and automated billing platform with real-time invoice generation.',
        description:
          'Built SwiftLink to streamline mobile/DTH recharge workflows and customer billing. Features plan browsing, instant transaction processing, automated invoice history, and an administrative interface for managing plans and user billing records.',
        tech_stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
        github_url: 'https://github.com/vishnukumar-ls',
        live_url: '',
        accent_color: 'violet',
        featured: true,
        display_order: 3,
      },
    ]);
    console.log('Seeded projects.');
  }

  // 6. Seed Certifications
  if ((await Certification.countDocuments()) === 0) {
    await Certification.create({
      title: 'Introduction to Internet of Things',
      issuer: 'NPTEL, IIT Kharagpur',
      score: '79%',
      issue_date: '2025',
      credential_url: '',
      description:
        'Completed 12-week certified coursework covering IoT architecture, sensor networks, communication protocols, and cloud integration.',
      display_order: 1,
    });
    console.log('Seeded certifications.');
  }

  // 7. Seed Achievements
  if ((await Achievement.countDocuments()) === 0) {
    await Achievement.insertMany([
      {
        title: 'First Prize – LLM Showdown',
        event_name: 'LLM Showdown (Inter-College Technical Event)',
        organizer: 'SSN Institutions',
        position: '1st Place',
        year: '2025',
        description:
          'Won First Prize at the inter-college LLM Showdown hosted by SSN Institutions for building and prompting high-accuracy, real-world large language model solutions under competitive constraints.',
        display_order: 1,
      },
      {
        title: 'Second Prize – LLM Showdown',
        event_name: 'LLM Showdown (Inter-College Technical Event)',
        organizer: 'SSN Institutions',
        position: '2nd Place',
        year: '2024',
        description:
          'Secured Second Prize at SSN Institutions, marking consecutive podium finishes at the inter-college LLM Showdown technical competition.',
        display_order: 2,
      },
    ]);
    console.log('Seeded achievements.');
  }

  console.log('MongoDB seeding completed successfully.');
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
