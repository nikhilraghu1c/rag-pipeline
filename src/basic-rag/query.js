import { createEmbeddings } from "./createEmbeddings.js";
import { retrieveChunks } from "./retrieveChunks.js";
import { buildContext } from "./buildContext.js";
import { generateResponse } from "./generateResponse.js";
import "dotenv/config";

const query  = "How many types of leaves are there in acme corp?";

const [embeddings] = await createEmbeddings(query);

const retrievedChunks = await retrieveChunks(embeddings.values);

const context = buildContext(retrievedChunks.points);

const response = await generateResponse(query, context);
console.log("Response:", response);