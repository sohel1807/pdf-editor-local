const fs = require("node:fs");
const path = require("node:path");

const apiBaseUrl = process.env.MODAL_API_URL?.trim();

if (!apiBaseUrl) {
    throw new Error("Set MODAL_API_URL to your deployed Modal app URL.");
}

let parsedApiUrl;
try {
    parsedApiUrl = new URL(apiBaseUrl);
} catch {
    throw new Error("MODAL_API_URL must be a valid HTTPS URL.");
}

if (
    parsedApiUrl.protocol !== "https:" ||
    parsedApiUrl.pathname !== "/" ||
    parsedApiUrl.search ||
    parsedApiUrl.hash ||
    parsedApiUrl.username ||
    parsedApiUrl.password
) {
    throw new Error("MODAL_API_URL must be an HTTPS origin without a path.");
}

const staticDir = path.join(__dirname, "static");
const outputDir = path.join(__dirname, "dist");
fs.mkdirSync(outputDir, { recursive: true });

for (const file of ["index.html", "app.js", "style.css"]) {
    fs.copyFileSync(path.join(staticDir, file), path.join(outputDir, file));
}

fs.writeFileSync(
    path.join(outputDir, "config.js"),
    `window.PDF_API_BASE_URL = ${JSON.stringify(parsedApiUrl.origin)};\n`
);
