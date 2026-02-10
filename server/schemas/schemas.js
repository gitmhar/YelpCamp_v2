const BaseJoi = require("joi");
const sanitizeHtml = require("sanitize-html");

const extension = (joi) => ({
  type: "string",
  base: joi.string(),
  messages: {
    "string.escapeHTML": "{{#label}} must not include HTML!",
  },
  rules: {
    escapeHTML: {
      validate(value, helpers) {
        const clean = sanitizeHtml(value, {
          allowedTags: [],
          allowedAttributes: {},
        });
        if (clean !== value)
          return helpers.error("string.escapeHTML", { value });
        return clean;
      },
    },
  },
});

const Joi = BaseJoi.extend(extension);

module.exports.registrationSchema = Joi.object({
  username: Joi.string().alphanum().min(5).max(18).required().escapeHTML(),
  email: Joi.string().email().required().escapeHTML(),
  password: Joi.string().required(),
}).required();

module.exports.loginSchema = Joi.object({
  username: Joi.string().required().escapeHTML(),
  password: Joi.string().required(),
}).required();

module.exports.campgroundSchema = Joi.object({
  campground: Joi.object({
    title: Joi.string().required().escapeHTML(),
    price: Joi.number().required().min(0),
    // images: Joi.string().required(),
    location: Joi.string().required().escapeHTML(),
    description: Joi.string().required().escapeHTML(),
  }).required(),
  deleteImages: Joi.array(),
});

module.exports.reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(0.5).max(5).messages({
      "number.min": "Please select at least one star.",
      "any.required": "Rating is required.",
    }),
    body: Joi.string().required().escapeHTML().messages({
      "string.empty": "Your thoughts are required.",
      "string.escapeHTML": "The review should not include HTML tags!",
      "any.required": "Review body is missing.",
    }),
  }).required(),
});
