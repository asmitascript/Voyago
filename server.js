if (process.env.NODE_ENV !== "production") {
    require("dotenv").config();
}

const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 8080; // hosts like Render set PORT themselves

mongoose
    .connect(process.env.ATLASDB_URL)
    .then(() => {
        console.log("Connected to DB");
        app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
    })
    .catch((err) => {
        console.error("DB connection failed:", err);
        process.exit(1);
    });