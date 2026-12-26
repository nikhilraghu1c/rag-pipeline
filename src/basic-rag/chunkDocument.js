import { randomUUID } from "crypto";

function chunkAcmeCorpus(corpusText) {
  // 1. Remove the navigation index and split into individual documents by header blocks
  const docBlocks = corpusText
    .split(/={70,}\nDOCUMENT ID:/)
    .slice(1); // Skip the top index block

  const chunks = [];

  for (const block of docBlocks) {
    // Re-attach the prefix and split header from body
    const fullBlock = "DOCUMENT ID:" + block;
    const [rawHeader, ...bodyParts] = fullBlock.split(/={70,}\n/);
    const body = bodyParts.join("\n").trim();

    // 2. Extract metadata from the document header
    const metadata = {
      docId: rawHeader.match(/DOCUMENT ID:\s*(.+)/)?.[1].trim(),
      title: rawHeader.match(/TITLE:\s*(.+)/)?.[1].trim(),
      owner: rawHeader.match(/OWNER:\s*(.+)/)?.[1].trim(),
      access: rawHeader.match(/ACCESS:\s*(.+)/)?.[1].trim(),
      status: rawHeader.match(/STATUS:\s*(.+)/)?.[1].trim(),
    };

    // Optional: Skip superseded documents at ingestion time, or keep them with status metadata
    // if (metadata.status?.startsWith("SUPERSEDED")) continue;

    // 3. Clean footer lines (e.g., "-- Page 1 of 2 --" and copyright footers)
    const cleanedBody = body
      .replace(/-- Page \d+ of \d+ --\n?/g, "")
      .replace(/Acme Technologies Pvt\. Ltd\. \| INTERNAL.*\n?/g, "")
      .replace(/=== END OF CORPUS ===/g, "")
      .trim();

    // 4. Split by numbered sections (e.g., "\n1. ", "\n2. ") to keep tables intact
    const sections = cleanedBody.split(/\n(?=\d+\.\s)/);

    for (const section of sections) {
      const trimmedSection = section.trim();
      if (!trimmedSection) continue;

      const sectionTitle = trimmedSection.split("\n")[0];

      // 5. Inject document context into the chunk text for better semantic retrieval
      const contextualizedText = `[${metadata.docId} | ${metadata.title} | ${sectionTitle}]\n${trimmedSection}`;

      chunks.push({
        // create uuid for each chunk
        id: randomUUID(),
        text: contextualizedText,
        metadata: {
          ...metadata,
          section: sectionTitle,
        },
      });
    }
  }

  return chunks;
}

export { chunkAcmeCorpus };

// Example usage:
// import fs from "fs";
// const rawCorpus = fs.readFileSync("acme_kb.txt", "utf-8");
// const vectorReadyChunks = chunkAcmeCorpus(rawCorpus);
// console.log(vectorReadyChunks[0]);
