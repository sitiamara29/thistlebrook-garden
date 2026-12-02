import { CONFIG } from './config.js';
import { input } from './input.js';
import { World } from './world.js';
import { Crops } from './crops.js';
import { Seasons } from './seasons.js';
import { Inventory } from './inventory.js';
import { Shop } from './shop.js';
import { ParticleSystem } from './particles.js';
import { HUD } from './hud.js';
import { SfxSystem } from './sfx.js';
import { Render } from './render.js';
import { setupShots } from './shots.js';

class Game {
    constructor() {
        const canvas = document.getElementById('gameCanvas');
        this.ctx = canvas.getContext('2d');
        input.init(canvas);

        this.state = 'title'; // 'title', 'playing', 'summary'
        this.world = new World();
        this.seasons = new Seasons();
        this.inventory = new Inventory(CONFIG.startingCoins);
        this.particles = new ParticleSystem();
        this.sfx = new SfxSystem();

        setupShots(this);
    }

    start() {
        this.lastTime = performance.now();
        requestAnimationFrame(this.loop.bind(this));
    }

    update() {
        this.particles.update();

        // Handle global spacebar to advance day in playing state
        if (this.state === 'playing') {
            if (input.keysPressed['Space']) {
                this.advanceDay();
            }
        }

        // Title Screen Click
        if (this.state === 'title') {
            if (input.wasMouseClicked) {
                this.sfx.init();
                this.state = 'playing';
                input.clearFrame();
                return;
            }
        }

        // Summary Screen Enter key or Click
        if (this.state === 'summary') {
            if (input.keysPressed['Enter'] || input.wasMouseClicked) {
                this.resetGame();
                this.state = 'playing';
                input.clearFrame();
                return;
            }
        }

        // Playing State Click Actions
        if (this.state === 'playing' && input.wasMouseClicked) {
            const mx = input.canvasX;
            const my = input.canvasY;

            // Check Shop click first
            if (Shop.handleClick(mx, my, this.inventory, this.sfx)) {
                input.clearFrame();
                return;
            }

            // Check Farm grid tile interaction
            const tile = this.world.getTileAtCanvasPos(mx, my);
            if (tile) {
                const season = this.seasons.getCurrentSeason();

                if (!tile.moist) {
                    // Water tile
                    tile.moist = true;
                    this.particles.addSplash(mx, my);
                    this.sfx.playWater();
                } else if (tile.crop && tile.crop.stage >= 4) {
                    // Harvest ripe crop
                    const harvestedType = Crops.harvest(tile);
                    if (harvestedType) {
                        this.inventory.addHarvest(harvestedType, 1);
                        this.particles.addHarvestPop(mx, my, CONFIG.crops[harvestedType].ripeColor);
                        this.particles.addPopup(mx, my, `+1 ${CONFIG.crops[harvestedType].name}`, '#f1c40f');
                        this.sfx.playHarvest();
                    }
                } else if (!tile.crop) {
                    // Plant seed from selected hotbar slot
                    const slot = input.selectedSlot;
                    // Hotbar slots 0,1,2 correspond to seed types
                    const seedKeys = Object.keys(CONFIG.crops);
                    if (slot >= 0 && slot < seedKeys.length) {
                        const seedType = seedKeys[slot];
                        if (this.inventory.removeSeed(seedType)) {
                            Crops.plant(tile, seedType);
                            this.particles.addPopup(mx, my, `-1 ${seedType}`, '#ff6b81');
                            this.sfx.playPlant();
                        } else {
                            this.sfx.playError();
                        }
                    }
                }
            }
        }

        input.clearFrame();
    }

    advanceDay() {
        const season = this.seasons.getCurrentSeason();
        const speedMult = CONFIG.seasonMultipliers[season];

        Crops.updateGrowth(this.world, season, speedMult);
        this.world.newDay();

        const yearCompleted = this.seasons.advanceDay();
        this.sfx.playCoin();

        if (yearCompleted) {
            this.state = 'summary';
        }
    }

    resetGame() {
        this.world = new World();
        this.seasons.reset();
        this.inventory.reset(CONFIG.startingCoins);
        this.particles.reset();
    }

    draw() {
        const season = this.seasons.getCurrentSeason();
        Render.drawBackground(this.ctx, season);

        if (this.state === 'title') {
            Render.drawTitleScreen(this.ctx);
        } else if (this.state === 'playing') {
            Render.drawWorld(this.ctx, this.world, input);
            this.particles.draw(this.ctx);
            HUD.draw(this.ctx, this.inventory, this.seasons, input);
            Render.drawWateringCanCursor(this.ctx, input);
        } else if (this.state === 'summary') {
            Render.drawWorld(this.ctx, this.world, input);
            HUD.draw(this.ctx, this.inventory, this.seasons, input);
            Render.drawSummaryScreen(this.ctx, this.inventory, this.seasons);
        }
    }

    loop(timestamp) {
        this.update();
        this.draw();
        requestAnimationFrame(this.loop.bind(this));
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    game.start();
});
