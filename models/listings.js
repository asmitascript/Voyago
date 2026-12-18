const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const review = require("./review.js");

const listingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        filename: String,
        url: String,
    },
    price: {
        type: Number,
    },
    location: {
        type: String,
    },
    country: {
        type: String
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review"
        }
    ],
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    category: {
        type: String,
        enum: ['mountains', 'cozy beach', 'resorts', 'hotels', 'forest', 'castle', 'farms', 'cities', 'camping', 'island'],
    },
    geometry: {
        type: {
            type: String,
            enum: ["Point"],
            required: true,
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            required: true
        }
    }

});

listingSchema.post("findOneAndDelete", async(listing)=>{
    if(listing) {
        await review.deleteMany({ _id: { $in: listing.reviews } });
    }
});
listingSchema.index({ category: 1, _id: 1 });

listingSchema.index(
    { title: "text", location: "text", country: "text", description: "text" },
    { weights: { title: 10, location: 5, country: 3, description: 1 }, name: "listing_text" }
);

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
