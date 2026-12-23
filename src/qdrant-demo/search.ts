import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config"; // Load environment variables from .env file

// Initialize Qdrant client with API key and host from environment variables
const qdrantClient = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});
const queryText = "tacos dishes";

// Perform a search query on the "items" collection using the provided query text
const results = await qdrantClient.query("items", {
    query: {
        text: queryText,
        model: "sentence-transformers/all-MiniLM-L6-v2",
    },
    with_payload: true, // Include payload data (item name, description, price, category) in the search results
    limit: 5,
    score_threshold: 0.5, // Filter results based on a minimum score threshold
});

// Log the search results, including item name, score, description, and price
for (const result of results.points) {
    console.log(`Item: ${result.payload?.item_name || "N/A"}`);
    console.log(`Score: ${result.score}`);
    console.log(`Description: ${result.payload?.description || "N/A"}`);
    console.log(`Price: ${result.payload?.price || "N/A"}`);
    console.log("---");
}