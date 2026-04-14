const { AppError } = require("../utils/appError");

const validateRequest = (schemas) => (req, _res, next) => {
  try {
    const validated = {};

    if (schemas.body) {
      validated.body = schemas.body.parse(req.body);
    }

    if (schemas.query) {
      validated.query = schemas.query.parse(req.query);
    }

    if (schemas.params) {
      validated.params = schemas.params.parse(req.params);
    }

    req.validated = validated;
    next();
  } catch (error) {
    if (error.name === "ZodError") {
      return next(
        new AppError(
          `Validation failed: ${error.issues.map((issue) => issue.message).join(", ")}`,
          400
        )
      );
    }

    return next(error);
  }
};

module.exports = { validateRequest };
