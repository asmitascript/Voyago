const GEOAPIFY_URL = "https://api.geoapify.com/v1/geocode/search";
const TIMEOUT_MS = 5000;
const RETRIES = 1;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Looks up coordinates for a place name. Never throws.
// Success: { ok: true, geometry: { type: "Point", coordinates: [lng, lat] } }
// Failure: { ok: false, reason: "empty" | "no-api-key" | "no-match" | "timeout" | "network" | "http-<status>" }
async function geocode(text) {
    const query = typeof text === "string" ? text.trim() : "";
    if (!query) return { ok: false, reason: "empty" };

    const key = process.env.GEOAPIFY_KEY;
    if (!key) return { ok: false, reason: "no-api-key" };

    const url = `${GEOAPIFY_URL}?text=${encodeURIComponent(query)}&limit=1&apiKey=${key}`;
    let reason = "unknown";

    for (let attempt = 0; attempt <= RETRIES; attempt++) {
        try {
            const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });

            // Rate limit or server trouble: worth one more try
            if (res.status === 429 || res.status >= 500) {
                reason = `http-${res.status}`;
                await sleep(500);
                continue;
            }
            // Bad key, bad request, etc.: retrying won't help
            if (!res.ok) return { ok: false, reason: `http-${res.status}` };

            const data = await res.json();
            const feature = data.features && data.features[0];
            const coords = feature && feature.geometry && feature.geometry.coordinates;
            const valid = Array.isArray(coords) && coords.length >= 2 && coords.every(Number.isFinite);
            if (!valid) return { ok: false, reason: "no-match" };

            return { ok: true, geometry: feature.geometry };
        } catch (err) {
            reason = err.name === "TimeoutError" ? "timeout" : "network";
            await sleep(500);
        }
    }
    return { ok: false, reason };
}

module.exports = geocode;