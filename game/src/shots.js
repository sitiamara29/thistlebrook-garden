import { CONFIG } from './config.js';

export function setupShots(game) {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    const seed = params.get('seed');

    if (shot) {
        window.__shotReady = false;

        setTimeout(() => {
            if (shot === 'title') {
                game.state = 'title';
            } else if (shot === 'play') {
                game.state = 'playing';
                // Stage mid-year scene with diverse beds and growth stages
                if (game.world && game.world.tiles.length > 0) {
                    // Bed 0: Parsnip sprout (stage 1)
                    game.world.tiles[0].moist = true;
                    game.world.tiles[0].crop = { type: 'parsnip', stage: 1, growth: 0.3 };

                    // Bed 1: Thistleberry growing (stage 2)
                    game.world.tiles[1].moist = true;
                    game.world.tiles[1].crop = { type: 'berry', stage: 2, growth: 0.6 };

                    // Bed 2: Sun-Pumpkin ripe (stage 4)
                    game.world.tiles[2].moist = true;
                    game.world.tiles[2].crop = { type: 'pumpkin', stage: 4, growth: 1.0 };

                    // Bed 3: Watered empty bed (darker, moist)
                    game.world.tiles[3].moist = true;
                    game.world.tiles[3].crop = null;

                    // Bed 4: Parsnip ripe (stage 4)
                    game.world.tiles[4].moist = true;
                    game.world.tiles[4].crop = { type: 'parsnip', stage: 4, growth: 1.0 };

                    // Bed 5: Berry budding (stage 3)
                    game.world.tiles[5].moist = true;
                    game.world.tiles[5].crop = { type: 'berry', stage: 3, growth: 0.8 };

                    // Bed 6: Pumpkin growing (stage 2)
                    game.world.tiles[6].moist = true;
                    game.world.tiles[6].crop = { type: 'pumpkin', stage: 2, growth: 0.55 };

                    // Beds 8, 9, 16: more crops for a lived-in garden
                    game.world.tiles[8].moist = true;
                    game.world.tiles[8].crop = { type: 'berry', stage: 4, growth: 1.0 };
                    game.world.tiles[9].moist = true;
                    game.world.tiles[9].crop = { type: 'pumpkin', stage: 3, growth: 0.85 };
                    game.world.tiles[16].moist = true;
                    game.world.tiles[16].crop = { type: 'parsnip', stage: 2, growth: 0.5 };

                    // Bed 7: Dry empty bed
                    game.world.tiles[7].moist = false;
                    game.world.tiles[7].crop = null;
                }

                game.inventory.coins = 285;
                game.inventory.seeds.parsnip = 5;
                game.inventory.seeds.berry = 3;
                game.inventory.seeds.pumpkin = 2;
                game.inventory.harvests.parsnip = 12;
                game.inventory.harvests.berry = 8;
                game.inventory.harvests.pumpkin = 4;
                game.inventory.totalHarvestCount = 24;

                game.seasons.day = 14; // Mid Summer
                game.seasons.seasonIndex = 1; // Summer

                // Position watering-can cursor over a tile
                game.input = game.input || {};
                game.input.canvasX = CONFIG.gridOffsetX + CONFIG.tileSize * 2.5;
                game.input.canvasY = CONFIG.gridOffsetY + CONFIG.tileSize * 1.5;
            } else if (shot === 'over') {
                game.state = 'summary';
                game.inventory.coins = 840;
                game.inventory.harvests = { parsnip: 25, berry: 18, pumpkin: 12 };
                game.inventory.totalHarvestCount = 55;
                game.seasons.year = 1;
                game.seasons.seasonIndex = 3; // Winter end
            }
            window.__shotReady = true;
        }, 2500);
    }
}
