/**
 * Creates standard CRUD handlers for a Mongoose model.
 */
function createCrudController({ Model, fields }) {
  const pickFields = (body) => {
    const data = {};
    for (const f of fields) {
      if (body[f] !== undefined) {
        data[f] = body[f];
      }
    }
    return data;
  };

  return {
    async list(req, res, next) {
      try {
        const docs = await Model.find().sort({ display_order: 1, _id: 1 });
        return res.json(docs);
      } catch (err) {
        return next(err);
      }
    },

    async getById(req, res, next) {
      try {
        const doc = await Model.findById(req.params.id);
        if (!doc) {
          return res.status(404).json({ error: 'Record not found.' });
        }
        return res.json(doc);
      } catch (err) {
        return next(err);
      }
    },

    async create(req, res, next) {
      try {
        const created = await Model.create(pickFields(req.body));
        return res.status(201).json(created);
      } catch (err) {
        return next(err);
      }
    },

    async update(req, res, next) {
      try {
        const updated = await Model.findByIdAndUpdate(
          req.params.id,
          pickFields(req.body),
          { new: true, runValidators: true }
        );
        if (!updated) {
          return res.status(404).json({ error: 'Record not found.' });
        }
        return res.json(updated);
      } catch (err) {
        return next(err);
      }
    },

    async remove(req, res, next) {
      try {
        const deleted = await Model.findByIdAndDelete(req.params.id);
        if (!deleted) {
          return res.status(404).json({ error: 'Record not found.' });
        }
        return res.json({ message: 'Deleted successfully.', id: req.params.id });
      } catch (err) {
        return next(err);
      }
    },
  };
}

module.exports = { createCrudController };
