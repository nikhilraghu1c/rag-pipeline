import { loadDocument } from "./loadDocument.js";
import { chunkAcmeCorpus } from "./chunkDocument.js";
import { createEmbeddingswithGemini } from "./createEmbeddings.js";
import { storeEmbeddingsInQdrant } from "./storeEmbeddings.js";
import "dotenv/config";

const filepath = "./src/docs/acme_internal_kb.txt"

const data = await loadDocument(filepath);

const chunks = chunkAcmeCorpus(data);
console.log(`Document chunked into ${chunks.length} chunks.`);

const embeddings = await createEmbeddingswithGemini(chunks);
console.log(`Embeddings created for ${embeddings.length} chunks.`);

await storeEmbeddingsInQdrant(embeddings);

console.log("Embeddings created and stored in Qdrant successfully.");