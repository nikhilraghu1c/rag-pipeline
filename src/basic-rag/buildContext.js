export function buildContext(chunks) {
    const context = chunks.map(
        (chunk) => {
            const { text, docId, title, section } = chunk.payload;
            const data = `DocId: ${docId}\nTitle: ${title}\nSection: ${section}\nText: ${text}`;
            return data;
        }
    );
    return context;
}