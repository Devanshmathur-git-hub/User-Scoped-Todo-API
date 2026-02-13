/**
 * Prevents client from setting owner via request body. Owner is always set from req.user.
 */
const sanitizeTaskBody = (req, res, next) => {
  if (req.body && typeof req.body === 'object') {
    delete req.body.owner;
  }
  next();
};

module.exports = sanitizeTaskBody;
