import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const rootDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

try {
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(join(outputDir, "screenshots"), { recursive: true });

  cpSync(join(rootDir, "game"), join(outputDir, "game"), { recursive: true });
  cpSync(join(rootDir, "screenshots"), join(outputDir, "screenshots"), { recursive: true });

  const dossierPayload = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });

  writeFileSync(join(outputDir, "dossier.json"), dossierPayload);
} catch (error) {
  if (error instanceof DossierError) {
    console.error(`[THISTLEBROOK Dossier Error] ${error.message}`);
  } else {
    console.error(`[THISTLEBROOK Entry Error]`, error);
  }
  process.exitCode = 1;
}
