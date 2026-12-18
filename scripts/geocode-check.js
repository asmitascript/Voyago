
if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const geocode = require("../utils/geocode.js");

const real = [
    // Indian cities
    "Goa, India",
    "Manali, India",
    "Jaipur, India",
    "Munnar, India",
    "Darjeeling, India",
    "Udaipur, India",
    "Rishikesh, India",
    "Kolkata, India",
    "Mumbai, India",
    "Srinagar, India",

    // International cities
    "Paris, France",
    "Nice, France",
    "Rome, Italy",
    "Florence, Italy",
    "Barcelona, Spain",
    "Lisbon, Portugal",
    "Bangkok, Thailand",
    "Tokyo, Japan",
    "Sydney, Australia",
    "Cape Town, South Africa",

    // Tourist destinations
    "Bali, Indonesia",
    "Phuket, Thailand",
    "Queenstown, New Zealand",
    "Marrakech, Morocco",
    "Dubai, United Arab Emirates",
    "Istanbul, Turkey",
    "Santorini, Greece",
    "Reykjavik, Iceland",
    "Banff, Canada",
    "Cusco, Peru",

    // Specific landmarks
    "Eiffel Tower, Paris, France",
    "Taj Mahal, Agra, India",
    "Colosseum, Rome, Italy",
    "Burj Khalifa, Dubai, UAE",
    "Statue of Liberty, New York, USA",

    // Hotels and resorts
    "Taj Lake Palace, Udaipur, India",
    "The Oberoi Udaivilas, Udaipur, India",
    "Marina Bay Sands, Singapore",
    "The Ritz Paris, Paris, France",
    "Burj Al Arab, Dubai, UAE",

    // States and regions
    "Kerala, India",
    "Rajasthan, India",
    "Himachal Pradesh, India",
    "California, United States",
    "Bavaria, Germany",

    // Ambiguous place names
    "Springfield, United States",
    "Cambridge, United Kingdom",
    "Victoria, Australia",
    "Newcastle, United Kingdom",
    "Richmond, United States"
];

const nonsense = [
    "zzzxqqqwwv",
    "!!!???",
    "not_a_real_place_928374",
    "asdfghjkl",
    "123456789999",
    "xyz nowhere land",
    "qwertyuiop",
    "this place does not exist",
    "abcxyz random location",
    "!!!!@@@@####"
];

const malformed = [
    "",
    "   ",
    "\t",
    "\n",
    null
];

const median = (a) => {
    if (!a.length) return 0;

    const sorted = [...a].sort((x, y) => x - y);
    const mid = Math.floor(sorted.length / 2);

    return sorted.length % 2
        ? sorted[mid]
        : (sorted[mid - 1] + sorted[mid]) / 2;
};

const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

async function check(list) {
    const rows = [];

    for (const place of list) {
        const start = Date.now();

        try {
            const r = await geocode(place);

            rows.push({
                place: place === null ? "null" : JSON.stringify(place),
                ok: Boolean(r?.ok),
                reason: r?.ok ? "" : (r?.reason || "unknown"),
                ms: Date.now() - start
            });
        } catch (err) {
            rows.push({
                place: place === null ? "null" : JSON.stringify(place),
                ok: false,
                reason: `exception: ${err.message}`,
                ms: Date.now() - start
            });
        }

        // Avoid exceeding the geocoding provider's rate limit.
        await sleep(250);
    }

    return rows;
}

function printSummary(label, rows) {
    const successful = rows.filter((r) => r.ok);
    const failed = rows.filter((r) => !r.ok);

    const times = successful.map((r) => r.ms);

    const successRate = rows.length
        ? (successful.length / rows.length) * 100
        : 0;

    console.log(`\n========== ${label} ==========`);
    console.log(`Total inputs: ${rows.length}`);
    console.log(`Successful: ${successful.length}`);
    console.log(`Failed: ${failed.length}`);
    console.log(`Success rate: ${successRate.toFixed(2)}%`);

    if (times.length) {
        console.log(`Median latency: ${median(times).toFixed(2)} ms`);
        console.log(`Average latency: ${(
            times.reduce((sum, t) => sum + t, 0) / times.length
        ).toFixed(2)} ms`);
        console.log(`Slowest latency: ${Math.max(...times)} ms`);
    }

    if (failed.length) {
        console.log("\nFailed inputs:");
        console.table(failed);
    }

    return { successful, failed };
}

async function run() {
    console.log("Starting Voyago geocoding benchmark...");
    console.log(`Real locations: ${real.length}`);
    console.log(`Nonsense inputs: ${nonsense.length}`);
    console.log(`Malformed inputs: ${malformed.length}`);

    // Test real-world locations.
    const realRows = await check(real);

    const realResult = printSummary(
        "REAL-WORLD LOCATION TEST",
        realRows
    );

    // Test nonsense inputs.
    const nonsenseRows = await check(nonsense);

    const nonsenseResult = printSummary(
        "INVALID LOCATION TEST",
        nonsenseRows
    );

    // Test empty and malformed inputs.
    const malformedRows = await check(malformed);

    const malformedResult = printSummary(
        "MALFORMED INPUT TEST",
        malformedRows
    );

    // Final benchmark summary.
    console.log("\n========== FINAL BENCHMARK ==========");

    console.log(
        `Real locations resolved: ${realResult.successful.length}/${real.length}`
    );

    console.log(
        `Real location success rate: ${(
            (realResult.successful.length / real.length) * 100
        ).toFixed(2)}%`
    );

    console.log(
        `Invalid inputs handled without exceptions: ${
            nonsenseResult.rows?.length ?? nonsenseRows.length
        }/${nonsense.length}`
    );

    const exceptions = [
        ...realRows,
        ...nonsenseRows,
        ...malformedRows
    ].filter((r) => r.reason.startsWith("exception:"));

    console.log(`Unexpected exceptions: ${exceptions.length}`);

    if (exceptions.length > 0) {
        console.table(exceptions);
    }

    if (realResult.failed.length > 0 || exceptions.length > 0) {
        console.log("\nReview failed cases before finalizing the benchmark.");
    } else {
        console.log("\nBenchmark completed. Review results before reporting.");
    }
}

run().catch((err) => {
    console.error("Benchmark failed:", err);
    process.exit(1);
});
