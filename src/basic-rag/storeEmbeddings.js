import { QdrantClient } from "@qdrant/js-client-rest";

export async function storeEmbeddingsInQdrant(embeddings) {
  const qdrantClient = new QdrantClient({
    url: process.env.QDRANT_HOST,
    apiKey: process.env.QDRANT_API_KEY,
  });
  console.log("Qdrant client initialized successfully.");

  const collectionName = "acme_corp_embeddings";

  // Check if the collection exists, if not create it
  const { exists } = await qdrantClient.collectionExists(collectionName);
  if (!exists) {
    await qdrantClient.createCollection(collectionName, {
      vectors: {
        size: 1536,
        distance: "Cosine",
      },
    });
  }

  // Prepare points for insertion
  const points = embeddings.map((embedding) => ({
    id: embedding.id,
    vector: embedding.embedding,
    payload: embedding.metadata,
  }));

  // Upsert points into the collection
  await qdrantClient.upsert(collectionName, { points });
}
