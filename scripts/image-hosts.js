if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const Listing = require("../models/listings.js");

async function run() {
    await mongoose.connect(process.env.ATLASDB_URL);

    // Only the original listings, not the seeded benchmark ones
    const docs = await Listing.find({ "image.filename": { $ne: "seed-data" } }, { "image.url": 1 }).lean();

    const hosts = {};
    for (const d of docs) {
        let host = "(no image)";
        try {
            host = new URL(d.image.url).hostname;
        } catch (e) {
            // missing or invalid URL
        }
        hosts[host] = (hosts[host] || 0) + 1;
    }

    console.log(`Original listings: ${docs.length}`);
    console.table(hosts);

    await mongoose.disconnect();
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});