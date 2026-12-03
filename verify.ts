import { readFile } from "node:fs/promises";
import { entry } from "./line.ts";

async function check(): Promise<void> {
  const written = await readFile("/output/entry.txt", "utf-8");
  const reencoded = Buffer.from(written, "utf-8").toString("utf-8");

  if (reencoded !== written) throw new Error("UTF-8 round-trip failed");
  if (written.length < 1 || written.length > 200) throw new Error("Character count out of range");
  if (!written.trim()) throw new Error("Text is only whitespace");
  if (written !== entry) throw new Error("Content mismatch");

  const byteCount = Buffer.byteLength(written, "utf-8");
  console.log(`${byteCount} ${written.length}`);
}

check().catch((err) => {
  console.error(err.message);
  process.exit(1);
});