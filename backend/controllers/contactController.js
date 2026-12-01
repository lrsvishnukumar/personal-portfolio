const { ContactMessage } = require('../models/PortfolioModels');

async function submitMessage(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    const created = await ContactMessage.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    return res.status(201).json({
      message: 'Your message has been sent successfully.',
      id: created.id,
    });
  } catch (err) {
    return next(err);
  }
}

async function listMessages(req, res, next) {
  try {
    const messages = await ContactMessage.find().sort({ created_at: -1, _id: -1 });
    return res.json(messages);
  } catch (err) {
    return next(err);
  }
}

async function toggleReadStatus(req, res, next) {
  try {
    const isRead = Boolean(req.body.is_read);
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { is_read: isRead },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json(updated);
  } catch (err) {
    return next(err);
  }
}

async function deleteMessage(req, res, next) {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    return res.json({ message: 'Message deleted successfully.', id: req.params.id });
  } catch (err) {
    return next(err);
  }
}

module.exports = { submitMessage, listMessages, toggleReadStatus, deleteMessage };
