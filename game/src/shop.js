import { CONFIG } from './config.js';

export const Shop = {
    // UI panel bounds for shop on screen
    bounds: { x: 770, y: 120, width: 160, height: 240 },

    isInside(mx, my) {
        return mx >= this.bounds.x && mx <= this.bounds.x + this.bounds.width &&
               my >= this.bounds.y && my <= this.bounds.y + this.bounds.height;
    },

    handleClick(mx, my, inventory, sfx) {
        if (!this.isInside(mx, my)) return false;

        const relY = my - this.bounds.y;
        // 3 seed types + sell all button
        const itemHeight = 50;
        const index = Math.floor((relY - 30) / itemHeight);

        const keys = Object.keys(CONFIG.crops);
        if (index >= 0 && index < keys.length) {
            const cropKey = keys[index];
            const def = CONFIG.crops[cropKey];
            if (inventory.coins >= def.seedCost) {
                inventory.coins -= def.seedCost;
                inventory.addSeed(cropKey, 1);
                sfx.playBuy();
                return true;
            } else {
                sfx.playError();
            }
        } else if (index === 3) {
            // Sell all harvests button
            let earned = 0;
            for (const k of keys) {
                const count = inventory.harvests[k];
                if (count > 0) {
                    earned += count * CONFIG.crops[k].sellValue;
                    inventory.harvests[k] = 0;
                }
            }
            if (earned > 0) {
                inventory.coins += earned;
                sfx.playCoin();
                return true;
            } else {
                sfx.playError();
            }
        }
        return false;
    }
};
