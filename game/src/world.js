import { CONFIG } from './config.js';

export class World {
    constructor() {
        this.cols = CONFIG.gridCols;
        this.rows = CONFIG.gridRows;
        this.tiles = [];

        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                this.tiles.push({
                    col: c,
                    row: r,
                    tilled: true, // All initial beds ready for cozy play
                    moist: false,
                    crop: null // { type: 'parsnip', stage: 0, growth: 0 }
                });
            }
        }
    }

    getTile(col, row) {
        if (col < 0 || col >= this.cols || row < 0 || row >= this.rows) return null;
        return this.tiles[row * this.cols + col];
    }

    getTileAtCanvasPos(mx, my) {
        const startX = CONFIG.gridOffsetX;
        const startY = CONFIG.gridOffsetY;
        const size = CONFIG.tileSize;

        const relX = mx - startX;
        const relY = my - startY;

        if (relX < 0 || relY < 0) return null;
        const col = Math.floor(relX / size);
        const row = Math.floor(relY / size);

        return this.getTile(col, row);
    }

    waterAll() {
        for (const tile of this.tiles) {
            if (tile.tilled) {
                tile.moist = true;
            }
        }
    }

    newDay() {
        for (const tile of this.tiles) {
            // Moisture dries up end of day unless watered
            // Actually, daily reset means moisture is consumed or dried
            // Let's make moisture dry out each night, requiring daily watering!
            tile.moist = false;
        }
    }
}
