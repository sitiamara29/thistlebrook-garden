import { CONFIG } from './config.js';

export class Seasons {
    constructor() {
        this.day = 1; // 1 to 40 total per year
        this.seasonIndex = 0; // 0: Spring, 1: Summer, 2: Autumn, 3: Winter
        this.totalDaysPerYear = CONFIG.daysPerSeason * CONFIG.seasons.length;
    }

    getCurrentSeason() {
        return CONFIG.seasons[this.seasonIndex];
    }

    getSeasonProgress() {
        // 0 to 1 within current season
        const dayInSeason = ((this.day - 1) % CONFIG.daysPerSeason);
        return dayInSeason / CONFIG.daysPerSeason;
    }

    advanceDay() {
        this.day++;
        this.seasonIndex = Math.floor((this.day - 1) / CONFIG.daysPerSeason) % CONFIG.seasons.length;
        if (this.day > this.totalDaysPerYear) {
            return true; // Year completed!
        }
        return false;
    }

    reset() {
        this.day = 1;
        this.seasonIndex = 0;
    }
}
