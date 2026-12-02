import { CONFIG } from './config.js';

export function setupShots(game) {
    const params = new URLSearchParams(window.location.search);
    const shot = params.get('shot');
    const seed = params.get('seed');

    if (shot) {
        // Disable real-time loops if needed or set up deterministic state
        window.__shotReady = false;

        setTimeout(() => {
            if (shot === 'title') {
                game.state = 'title';
            } else if (shot === 'play') {
                game.state = 'playing';
                // Populate beds for a rich screenshot
                if (game.world && game.world.tiles.length > 0) {
                    game.world.tiles[0].moist = true;
                    game.world.tiles[0].crop = { type: 'parsnip', stage: 1, growth: 0.2 };

                    game.world.tiles[1].moist = true;
                    game.world.tiles[1].crop = { type: 'berry', stage: 3, growth: 0.8 };

                    game.world.tiles[2].moist = true;
                    game.world.tiles[2].crop = { type: 'pumpkin', stage: 4, growth: 1.0 }; // Ripe

                    game.world.tiles[3].moist = true; // Watered empty bed
                }
                game.inventory.coins = 240;
                game.inventory.seeds.parsnip = 4;
                game.inventory.seeds.berry = 2;
                game.inventory.seeds.pumpkin = 1;
                game.inventory.harvests.parsnip = 5;
                game.inventory.harvests.berry = 3;
                game.inventory.harvests.pumpkin = 2;
                game.seasons.day = 12; // Summer
                game.seasons.seasonIndex = 1;
            } else if (shot === 'over') {
                game.state = 'summary';
                game.inventory.coins = 520;
                game.inventory.totalHarvestCount = 28;
                game.inventory.harvests = { parsnip: 12, berry: 10, pumpkin: 6 };
            }
            window.__shotReady = true;
        }, 100);
    }
}
