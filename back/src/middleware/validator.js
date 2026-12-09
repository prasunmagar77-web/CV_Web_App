const z = require("zod");
const { ZodError } = require("zod");

const validation = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const formattedError = z.flattenError(error);
      return res.status(400).json(formattedError);
    }
  }
};

module.exports = validation;
