import { ingest } from "./ingest.js";

ingest().catch((error) => {
    console.error("❌ Error during ingestion:", error);
    process.exit(1);
});