const UNSPLASH_HOST = "images.unsplash.com";
const CLOUDINARY_HOST = "res.cloudinary.com";

// Returns a resized, compressed version of an image URL.
// Unknown hosts and invalid URLs are returned unchanged, so nothing breaks.
function resizeImage(url, width = 600) {
    if (!url || typeof url !== "string") return url;

    let parsed;
    try {
        parsed = new URL(url);
    } catch (e) {
        return url;
    }

    if (parsed.hostname === UNSPLASH_HOST) {
        parsed.searchParams.set("auto", "format"); // WebP/AVIF where the browser supports it
        parsed.searchParams.set("fit", "crop");
        parsed.searchParams.set("w", String(width));
        parsed.searchParams.set("q", "70");
        return parsed.toString();
    }

    if (parsed.hostname === CLOUDINARY_HOST && parsed.pathname.includes("/image/upload/")) {
        // f_auto: best format, q_auto: best quality/size balance, c_limit: shrink only, never enlarge
        parsed.pathname = parsed.pathname.replace(
            "/image/upload/",
            `/image/upload/f_auto,q_auto,w_${width},c_limit/`
        );
        return parsed.toString();
    }

    return url;
}

module.exports = resizeImage;