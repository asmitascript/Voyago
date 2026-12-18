if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const Listing = require("../models/listings.js");
const User = require("../models/user.js");

const TOTAL = 50000;
const BATCH = 500;
const MARKER = "seed-data"; // stored in image.filename so seeded listings are easy to find and remove

// [location, country, longitude, latitude]
const places = [
    ["Goa", "India", 74.124, 15.2993],
    ["Manali", "India", 77.1892, 32.2396],
    ["Jaipur", "India", 75.7873, 26.9124],
    ["Munnar", "India", 77.0595, 10.0889],
    ["Darjeeling", "India", 88.2627, 27.036],
    ["Udaipur", "India", 73.7125, 24.5854],
    ["Rishikesh", "India", 78.2676, 30.0869],
    ["Paris", "France", 2.3522, 48.8566],
    ["Nice", "France", 7.262, 43.7102],
    ["Rome", "Italy", 12.4964, 41.9028],
    ["Florence", "Italy", 11.2558, 43.7696],
    ["Barcelona", "Spain", 2.1734, 41.3851],
    ["Lisbon", "Portugal", -9.1393, 38.7223],
    ["Bali", "Indonesia", 115.1889, -8.4095],
    ["Bangkok", "Thailand", 100.5018, 13.7563],
    ["Phuket", "Thailand", 98.3923, 7.8804],
    ["Tokyo", "Japan", 139.6917, 35.6895],
    ["Kyoto", "Japan", 135.7681, 35.0116],
    ["Sydney", "Australia", 151.2093, -33.8688],
    ["Queenstown", "New Zealand", 168.6626, -45.0312],
    ["Cape Town", "South Africa", 18.4241, -33.9249],
    ["Marrakech", "Morocco", -7.9811, 31.6295],
    ["Dubai", "United Arab Emirates", 55.2708, 25.2048],
    ["Istanbul", "Turkey", 28.9784, 41.0082],
    ["Santorini", "Greece", 25.4615, 36.3932],
    ["Reykjavik", "Iceland", -21.8174, 64.1265],
    ["Banff", "Canada", -115.5708, 51.1784],
    ["Vancouver", "Canada", -123.1207, 49.2827],
    ["New York", "United States", -74.006, 40.7128],
    ["Aspen", "United States", -106.8175, 39.1911],
    ["Cancun", "Mexico", -86.8515, 21.1619],
    ["Rio de Janeiro", "Brazil", -43.1729, -22.9068],
    ["Cusco", "Peru", -71.9675, -13.5319],
    ["Interlaken", "Switzerland", 7.8632, 46.6863],
    ["Edinburgh", "United Kingdom", -3.1883, 55.9533],
    ["Male", "Maldives", 73.5093, 4.1755],
];

const categories = ["mountains", "cozy beach", "resorts", "hotels", "forest", "castle", "farms", "cities", "camping", "island"];
const adjectives = ["Cozy", "Luxury", "Rustic", "Modern", "Charming", "Secluded", "Sunny", "Peaceful", "Elegant", "Historic"];
const sentences = [
    "A quiet retreat with stunning views and easy access to local attractions.",
    "Perfect for families, couples, and solo travellers looking for a break.",
    "Wake up to fresh air, great food nearby, and plenty to explore.",
    "Recently renovated with comfortable beds and a fully equipped kitchen.",
    "Walking distance to cafes, markets, and public transport.",
    "Ideal for a long weekend or an extended stay away from the crowds.",
    "Friendly hosts, spotless rooms, and a view you will not forget.",
    "A hidden gem loved by guests who return year after year.",
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const jitter = () => (Math.random() - 0.5) * 0.2; // spreads listings around each city

function buildListing(owner, imageUrl) {
    const [location, country, lng, lat] = pick(places);
    const category = pick(categories);
    const description = [pick(sentences), pick(sentences), pick(sentences)].join(" ");
    return {
        title: `${pick(adjectives)} ${category} stay in ${location}`,
        description,
        image: { filename: MARKER, url: imageUrl },
        price: 500 + Math.floor(Math.random() * 20000),
        location,
        country,
        category,
        owner: owner._id,
        geometry: { type: "Point", coordinates: [lng + jitter(), lat + jitter()] },
    };
}

async function run() {
    await mongoose.connect(process.env.ATLASDB_URL);
    console.log("Connected to DB");

    if (process.argv[2] === "clean") {
        const result = await Listing.deleteMany({ "image.filename": MARKER });
        console.log(`Removed ${result.deletedCount} seeded listings`);
    } else {
        const existing = await Listing.countDocuments({ "image.filename": MARKER });
        if (existing > 0) {
            console.log(`Already seeded (${existing} listings). Run "node scripts/seed.js clean" first.`);
        } else {
            const owner = await User.findOne();
            if (!owner) {
                console.log("No users found. Register an account in the app first, then run this again.");
            } else {
                const sample = await Listing.findOne({ "image.url": { $exists: true, $ne: null }, "image.filename": { $ne: MARKER } });
                const imageUrl = sample?.image?.url || "https://res.cloudinary.com/demo/image/upload/sample.jpg";

                for (let done = 0; done < TOTAL; done += BATCH) {
                    const docs = Array.from({ length: BATCH }, () => buildListing(owner, imageUrl));
                    await Listing.insertMany(docs);
                    if ((done + BATCH) % 5000 === 0) console.log(`Inserted ${done + BATCH} / ${TOTAL}`);
                }
                console.log("Done.");
            }
        }
    }

    await mongoose.disconnect();
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});