const { AboutInfo } = require('../models/PortfolioModels');

async function getAbout(req, res, next) {
  try {
    const about = await AboutInfo.findOne().sort({ _id: 1 });
    if (!about) {
      return res.status(404).json({ error: 'About information not configured.' });
    }
    return res.json(about);
  } catch (err) {
    return next(err);
  }
}

async function updateAbout(req, res, next) {
  try {
    const {
      full_name,
      hero_heading,
      hero_subtitle,
      hero_intro,
      interests,
      bio,
      education_degree,
      college,
      cgpa,
      location,
      current_status,
      github_url,
      linkedin_url,
      email,
    } = req.body;

    const payload = {
      full_name,
      hero_heading,
      hero_subtitle,
      hero_intro,
      interests: Array.isArray(interests) ? interests : [],
      bio,
      education_degree,
      college,
      cgpa,
      location,
      current_status,
      github_url: github_url || '',
      linkedin_url: linkedin_url || '',
      email: email || '',
    };

    const existing = await AboutInfo.findOne().sort({ _id: 1 });
    if (!existing) {
      const created = await AboutInfo.create(payload);
      return res.json(created);
    }

    const updated = await AboutInfo.findByIdAndUpdate(existing._id, payload, {
      new: true,
      runValidators: true,
    });
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

module.exports = { getAbout, updateAbout };
