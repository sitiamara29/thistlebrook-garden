export class Inventory {
    constructor(startingCoins = 50) {
        this.coins = startingCoins;
        this.seeds = {
            parsnip: 3,
            berry: 2,
            pumpkin: 1
        };
        this.harvests = {
            parsnip: 0,
            berry: 0,
            pumpkin: 0
        };
        this.totalHarvestCount = 0;
    }

    addSeed(type, count = 1) {
        if (this.seeds[type] !== undefined) {
            this.seeds[type] += count;
        }
    }

    removeSeed(type) {
        if (this.seeds[type] && this.seeds[type] > 0) {
            this.seeds[type]--;
            return true;
        }
        return false;
    }

    addHarvest(type, count = 1) {
        if (this.harvests[type] !== undefined) {
            this.harvests[type] += count;
            this.totalHarvestCount += count;
        }
    }

    removeHarvest(type, count = 1) {
        if (this.harvests[type] && this.harvests[type] >= count) {
            this.harvests[type] -= count;
            return true;
        }
        return false;
    }

    reset(startingCoins = 50) {
        this.coins = startingCoins;
        this.seeds = { parsnip: 3, berry: 2, pumpkin: 1 };
        this.harvests = { parsnip: 0, berry: 0, pumpkin: 0 };
        this.totalHarvestCount = 0;
    }
}
