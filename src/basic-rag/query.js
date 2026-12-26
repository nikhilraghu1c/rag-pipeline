import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import "dotenv/config";

const query  = "Kya Acme adoption leave deta hai? agr documentation ya knowledge base me answer nahi h to bolo ki nahi deta hai.";

const [embeddings] = await createEmbeddings(query);

const retrievedChunks = await retrieveChunks(embeddings.values);

const context = buildContext(retrievedChunks.points);

const response = await generateResponse(query, context);
console.log("Response:", response);