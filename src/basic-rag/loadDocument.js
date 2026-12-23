import { readFile } from "node:fs/promises";

export async function loadDocument(filepath) {
  return await readFile(filepath, "utf8");
}