import { CONFIG } from './config.js';

export class Seasons {
    constructor() {
        this.day = 1; // 1 to 40 total per year
        this.seasonIndex = 0; // 0: Spring, 1: Summer, 2: Autumn, 3: Winter
        this.year = 1;
        this.totalDaysPerYear = CONFIG.daysPerSeason * CONFIG.seasons.length;
    }

    getCurrentSeason() {
        return CONFIG.seasons[this.seasonIndex];
    }

    get dayInSeason() {
        // Returns 1 to CONFIG.daysPerSeason
        return ((this.day - 1) % CONFIG.daysPerSeason) + 1;
    }

    get daysInSeason() {
        return CONFIG.daysPerSeason;
    }

    getSeasonProgress() {
        // 0 to 1 within current season
        const d = (this.day - 1) % CONFIG.daysPerSeason;
        return d / CONFIG.daysPerSeason;
    }

    advanceDay() {
        this.day++;
        this.seasonIndex = Math.floor((this.day - 1) / CONFIG.daysPerSeason) % CONFIG.seasons.length;
        if (this.day > this.totalDaysPerYear) {
            this.year++;
            this.day = 1;
            this.seasonIndex = 0;
            return true; // Year completed!
        }
        return false;
    }

    reset() {
        this.day = 1;
        this.seasonIndex = 0;
        this.year = 1;
    }
}
