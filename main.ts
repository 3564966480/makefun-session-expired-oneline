// Your Session Has Expired: The One-Line Version That Hurts
// The session-timeout notice, rewritten the way it actually feels:
// forty minutes of careful form-filling, dismissed as inactivity.
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const NOTICE =
  "Your session has expired — apparently the 40 minutes you spent filling in that form counted as 'inactive,' so please start over, hero.";

const LIMIT = 199;

async function emit(text: string): Promise<void> {
  const target = resolve(process.env.MAKEFUN_OUTPUT_DIR || "out");
  await mkdir(target, { recursive: true });
  await writeFile(resolve(target, "entry.txt"), text + "\n", "utf8");
  process.stdout.write(text + "\n");
}

const characters = [...NOTICE].length;
if (characters === 0 || characters > LIMIT) {
  throw new Error(`notice must be 1-${LIMIT} characters, got ${characters}`);
}

await emit(NOTICE);
