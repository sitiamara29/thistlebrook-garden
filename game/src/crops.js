import { CONFIG } from './config.js';

export const Crops = {
    updateGrowth(world, season, speedMultiplier) {
        if (season === 'Winter' || speedMultiplier <= 0) return;

        for (const tile of world.tiles) {
            if (tile.crop && tile.moist) {
                const def = CONFIG.crops[tile.crop.type];
                if (!def) continue;

                const reqDays = def.growthDays;
                const inc = (1 / reqDays) * speedMultiplier;
                tile.crop.growth += inc;

                const progress = tile.crop.growth;
                if (progress >= 1.0) {
                    tile.crop.growth = 1.0;
                    tile.crop.stage = 4; // Ripe
                } else if (progress >= 0.75) {
                    tile.crop.stage = 3; // Budding
                } else if (progress >= 0.45) {
                    tile.crop.stage = 2; // Growing
                } else if (progress >= 0.15) {
                    tile.crop.stage = 1; // Sprout
                } else {
                    tile.crop.stage = 0; // Seed
                }
            }
        }
    },

    plant(tile, seedType) {
        if (!tile || !tile.tilled || tile.crop) return false;
        if (!CONFIG.crops[seedType]) return false;

        tile.crop = {
            type: seedType,
            stage: 0,
            growth: 0.0
        };
        return true;
    },

    harvest(tile) {
        if (!tile || !tile.crop || tile.crop.stage < 4) return null;
        const cropType = tile.crop.type;
        tile.crop = null;
        return cropType;
    }
};
