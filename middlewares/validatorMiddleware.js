 const { validationResult } = require('express-validator');

 // should add next
const validatorMiddleware = (req, res, next) => {
  const errors = validationResult(req);
    // find validation errors in request and wrap them in handy function
    //is ready function from valdtion express website 
    // put ir as it without no change 
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

module.exports = validatorMiddleware;
