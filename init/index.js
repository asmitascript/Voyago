
require("dotenv").config();

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listings.js");

const MONGO_URL = process.env.ATLASDB_URL;

async function main() {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to DB");

    const ownerId = "6b22d51053a5bb6a8b65f18a";

    const listings = initData.data.map((object) => ({
        ...object,
        owner: ownerId
    }));

    await Listing.deleteMany({});
    await Listing.insertMany(listings);

    console.log(`${listings.length} listings saved`);

    await mongoose.connection.close();
}

main().catch(async (err) => {
    console.error(err);
    await mongoose.connection.close();
});
