import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

const qdrantClient = new QdrantClient({
  url: process.env.QDRANT_HOST,
  apiKey: process.env.QDRANT_API_KEY,
});

export async function retrieveChunks(embedding) {
  const results = await qdrantClient.query("acme_embeddings", {
    query: embedding,
    with_payload: true,
    limit: 3,
  });

  return results;
}
