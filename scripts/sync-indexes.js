if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const Listing = require("../models/listings.js");

async function run() {
    await mongoose.connect(process.env.ATLASDB_URL);
    console.log("Connected to DB");

    const dropped = await Listing.syncIndexes();
    console.log("Dropped indexes:", dropped);

    const indexes = await Listing.collection.indexes();
    console.log("Current indexes:");
    indexes.forEach((i) => console.log("  ", i.name, JSON.stringify(i.key)));

    await mongoose.disconnect();
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});