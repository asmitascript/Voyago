if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const Listing = require("../models/listings.js");

// Usage:
//   node scripts/benchmark.js before            (original regex search)
//   node scripts/benchmark.js after-final final (same logic as the controller)
const label = process.argv[2] || "before";
const FINAL = process.argv[3] === "final";
const RUNS = 7;

const categoryKeywords = [
    "mountains", "cozy beach", "resorts", "hotels", "forest",
    "castle", "farms", "cities", "camping", "island",
];

const escapeRegex = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function regexOr(words, escape) {
    const or = [];
    for (const w of words) {
        const regex = new RegExp(escape ? escapeRegex(w) : w, "i");
        or.push(
            { title: { $regex: regex } },
            { location: { $regex: regex } },
            { country: { $regex: regex } },
            { description: { $regex: regex } }
        );
    }
    return or;
}

function buildFilter(q, category) {
    const filter = {};
    if (category) filter.category = category.toLowerCase();
    if (!q) return filter;

    let text = q.trim().toLowerCase();
    const match = categoryKeywords.find((c) => text.includes(c));
    if (match && !filter.category) filter.category = match;

    if (!FINAL) {
        // Original behaviour: the category phrase also stays in the search words
        filter.$or = regexOr(text.split(/\s+/), false);
        return filter;
    }

    // Controller behaviour: a category phrase is removed from the search words
    if (match && filter.category === match) text = text.replace(match, " ");
    const words = text.split(/\s+/).map((w) => w.replace(/["\\]/g, "")).filter(Boolean);

    if (words.length === 1) {
        filter.$text = { $search: words[0] };
    } else if (words.length > 1) {
        filter.$or = regexOr(words, true);
    }
    return filter;
}

const cases = [
    { name: "Category filter (castle)", filter: buildFilter(null, "castle"), skip: 0 },
    { name: "Category filter, page 40", filter: buildFilter(null, "castle"), skip: 351 },
    { name: "Search: one word (lisbon)", filter: buildFilter("lisbon", null), skip: 0 },
    { name: "Search: three words (quiet view paris)", filter: buildFilter("quiet view paris", null), skip: 0 },
    { name: "Search: 'cozy beach goa'", filter: buildFilter("cozy beach goa", null), skip: 0 },
    { name: "No filter, page 500 (deep page)", filter: {}, skip: 4491 },
];

const median = (arr) => {
    const s = [...arr].sort((a, b) => a - b);
    return s[Math.floor(s.length / 2)];
};

function scanType(explain) {
    const text = JSON.stringify(explain.queryPlanner);
    if (text.includes("COLLSCAN")) return "COLLSCAN (reads everything)";
    if (text.includes("TEXT")) return "TEXT index (uses index)";
    if (text.includes("IXSCAN")) return "IXSCAN (uses index)";
    return "other";
}

function pageQuery(c) {
    if (c.filter.$text) {
        return Listing.find(c.filter, { score: { $meta: "textScore" } })
            .sort({ score: { $meta: "textScore" }, _id: 1 })
            .skip(c.skip)
            .limit(9)
            .lean();
    }
    return Listing.find(c.filter).sort({ _id: 1 }).skip(c.skip).limit(9).lean();
}

async function timeIt(fn) {
    await fn(); // warm-up run, not counted
    const times = [];
    for (let i = 0; i < RUNS; i++) {
        const start = process.hrtime.bigint();
        await fn();
        times.push(Number(process.hrtime.bigint() - start) / 1e6);
    }
    return median(times);
}

async function run() {
    await mongoose.connect(process.env.ATLASDB_URL);
    const total = await Listing.estimatedDocumentCount();
    console.log(`Connected. Listings in collection: ${total}`);
    console.log(`Mode: ${FINAL ? "final (controller logic)" : "original regex"}\n`);

    const results = [];

    for (const c of cases) {
        const explain = await pageQuery(c).explain("executionStats");
        const stats = explain.executionStats;

        // The app uses estimatedDocumentCount() (metadata only) when there is no filter,
        // so it reads no documents; every other count scans its matches.
        const isEmptyFilter = Object.keys(c.filter).length === 0;
        const countStats = isEmptyFilter
            ? { totalDocsExamined: 0, totalKeysExamined: 0, executionTimeMillis: 0 }
            : (await Listing.find(c.filter, { _id: 1 }).lean().explain("executionStats")).executionStats;

        const wallMs = await timeIt(() => pageQuery(c).exec());

        results.push({
            Query: c.name,
            "Scan type": scanType(explain),
            "Page docs examined": stats.totalDocsExamined,
            "Page keys examined": stats.totalKeysExamined,
            "Page server ms": stats.executionTimeMillis,
            "Count docs examined": countStats.totalDocsExamined,
            "Count keys examined": countStats.totalKeysExamined,
            "Count server ms": countStats.executionTimeMillis,
            "Find ms (with network)": Math.round(wallMs),
        });
    }

    console.table(results);

    const dir = path.join(__dirname, "..", "benchmarks");
    fs.mkdirSync(dir, { recursive: true });
    const file = path.join(dir, `${label}.json`);
    fs.writeFileSync(
        file,
        JSON.stringify({ label, mode: FINAL ? "final" : "regex", date: new Date().toISOString(), totalListings: total, results }, null, 2)
    );
    console.log(`\nSaved to ${file}`);

    await mongoose.disconnect();
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});