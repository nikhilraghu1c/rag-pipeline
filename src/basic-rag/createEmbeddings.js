import { OpenAI } from "openai";
import { GoogleGenAI } from "@google/genai";

async function createEmbeddings(chunks) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });
  const response = await ai.models.embedContent({
    model: "gemini-embedding-001",
    contents: chunks,
    config: {
      taskType: "RETRIEVAL_DOCUMENT", // Optimizes vector for RAG document storage
      outputDimensionality: 1536, // Matches OpenAI's 1536 (supports 128 to 3072)
    },
  });
  return response.embeddings; // Raw float array
}

async function createEmbeddingswithGemini(chunks) {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const embeddings = [];

  // Do only for first 2 chunks for testing
  for (const chunk of chunks) {
    const response = await ai.models.embedContent({
      model: "gemini-embedding-001",
      contents: chunk.text,
      config: {
        taskType: "RETRIEVAL_DOCUMENT", // Optimizes vector for RAG document storage
        outputDimensionality: 1536, // Matches OpenAI's 1536 (supports 128 to 3072)
      },
    });

    embeddings.push({
      id: chunk.id,
      embedding: response.embeddings[0].values, // Raw float array
      metadata: { ...chunk.metadata, text: chunk.text },
    });
  }
  return embeddings;
}

async function createEmbeddingswithOpenAI(chunks) {
  const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const embeddings = [];

  for (const chunk of chunks) {
    const response = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: chunk.text,
      dimensions: 1536,
      encoding_format: "float",
    });

    embeddings.push({
      id: chunk.id,
      embedding: response.data[0].embedding,
      metadata: { ...chunk.metadata, text: chunk.text },
    });
  }

  return embeddings;
}

export { createEmbeddingswithGemini, createEmbeddingswithOpenAI, createEmbeddings };
