import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const gameSource = join(__dirname, "game");
const screenshotsSource = join(__dirname, "screenshots");

const gameDest = join(outputDir, "game");
const screenshotsDest = join(outputDir, "screenshots");

try {
  // Ensure output directory and screenshots directory exist
  mkdirSync(outputDir, { recursive: true });
  mkdirSync(screenshotsDest, { recursive: true });

  // Copy game and screenshots directories into output directory
  cpSync(gameSource, gameDest, { recursive: true });
  cpSync(screenshotsSource, screenshotsDest, { recursive: true });

  // Build dossier with exact required caps and write dossier.json
  const caps = {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  };

  const dossierData = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, "dossier.json"), dossierData);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(err.message);
  } else {
    console.error(err);
  }
  process.exitCode = 1;
}
