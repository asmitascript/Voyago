
const Joi = require("joi");

const listingSchema = Joi.object({
    listing: Joi.object({
        title: Joi.string().trim().min(3).max(100).required(),
        description: Joi.string().trim().min(10).max(2000).required(),
        location: Joi.string().trim().min(2).max(100).required(),
        country: Joi.string().trim().min(2).max(100).required(),

        price: Joi.number().min(0).required(),

        category: Joi.string().valid(
            "mountains",
            "cozy beach",
            "resorts",
            "hotels",
            "forest",
            "castle",
            "farms",
            "cities",
            "camping",
            "island"
        ).required()
    }).required()
});

const reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().integer().min(1).max(5).required(),
        comment: Joi.string().trim().min(3).max(1000).required()
    }).required()
});

module.exports = { listingSchema, reviewSchema };
