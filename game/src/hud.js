import { CONFIG } from './config.js';

export const HUD = {
    draw(ctx, inventory, seasons, input) {
        // Top-left: Coins
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(20, 16, 150, 44, 10);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#d4ac0d';
        ctx.fillText(`🪙 ${inventory.coins}`, 35, 45);

        // Top-right: Season Calendar Wheel & Day
        const wheelX = CONFIG.canvasWidth - 90;
        const wheelY = 65;
        const radius = 45;

        ctx.beginPath();
        ctx.arc(wheelX, wheelY, radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.fill();
        ctx.stroke();

        // Season segments (Spring, Summer, Autumn, Winter)
        const currentSeason = seasons.getCurrentSeason();
        const seasonsList = CONFIG.seasons;
        for (let i = 0; i < 4; i++) {
            const startAngle = (i * Math.PI / 2) - Math.PI / 2;
            const endAngle = startAngle + Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(wheelX, wheelY);
            ctx.arc(wheelX, wheelY, radius, startAngle, endAngle);
            ctx.closePath();
            if (seasonsList[i] === currentSeason) {
                ctx.fillStyle = i === 0 ? 'rgba(85, 239, 196, 0.4)' :
                                i === 1 ? 'rgba(253, 203, 110, 0.4)' :
                                i === 2 ? 'rgba(225, 112, 85, 0.4)' : 'rgba(116, 185, 255, 0.4)';
                ctx.fill();
            }
            ctx.stroke();
        }

        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.textAlign = 'center';
        ctx.fillText(currentSeason.toUpperCase(), wheelX, wheelY - 5);
        ctx.font = 'bold 14px sans-serif';
        ctx.fillStyle = '#0984e3';
        ctx.fillText(`Day ${seasons.day}/40`, wheelX, wheelY + 18);

        // Shop Panel on Right
        const shopX = 770;
        const shopY = 120;
        const shopW = 160;
        const shopH = 240;

        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.beginPath();
        ctx.roundRect(shopX, shopY, shopW, shopH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 14px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.fillText('🌱 SEED SHOP', shopX + 15, shopY + 25);
        ctx.font = '11px sans-serif';
        ctx.fillStyle = '#636e72';
        ctx.fillText('Click to buy seeds', shopX + 15, shopY + 42);

        const cropKeys = Object.keys(CONFIG.crops);
        let itemY = shopY + 55;
        for (let i = 0; i < cropKeys.length; i++) {
            const k = cropKeys[i];
            const def = CONFIG.crops[k];
            ctx.fillStyle = '#f5f6fa';
            ctx.fillRect(shopX + 10, itemY, shopW - 20, 42);
            ctx.strokeStyle = '#dfe4ea';
            ctx.strokeRect(shopX + 10, itemY, shopW - 20, 42);

            ctx.fillStyle = '#2f3640';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(def.name, shopX + 16, itemY + 18);
            ctx.fillStyle = '#d4ac0d';
            ctx.font = '11px sans-serif';
            ctx.fillText(`${def.seedCost}🪙 | sell ${def.sellValue}`, shopX + 16, itemY + 34);

            itemY += 46;
        }

        // Sell all button at bottom of shop
        ctx.fillStyle = '#e1b12c';
        ctx.beginPath();
        ctx.roundRect(shopX + 10, itemY, shopW - 20, 36, 8);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💰 SELL ALL CROPS', shopX + shopW / 2, itemY + 23);
        ctx.textAlign = 'left';

        // Hotbar Bottom Center (6 slots: 3 seeds, 3 harvests)
        const hotbarW = 460;
        const hotbarH = 68;
        const hotbarX = (CONFIG.canvasWidth - hotbarW) / 2;
        const hotbarY = CONFIG.canvasHeight - 80;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(hotbarX, hotbarY, hotbarW, hotbarH, 12);
        ctx.fill();
        ctx.stroke();

        const slotSize = 56;
        const slotGap = 16;
        const startSlotX = hotbarX + 16;
        const startSlotY = hotbarY + 6;

        const slotItems = [
            { type: 'seed', key: 'parsnip', label: 'Parsnip Seed', count: inventory.seeds.parsnip, color: CONFIG.crops.parsnip.seedColor },
            { type: 'seed', key: 'berry', label: 'Berry Seed', count: inventory.seeds.berry, color: CONFIG.crops.berry.seedColor },
            { type: 'seed', key: 'pumpkin', label: 'Pumpkin Seed', count: inventory.seeds.pumpkin, color: CONFIG.crops.pumpkin.seedColor },
            { type: 'harvest', key: 'parsnip', label: 'Parsnip Crop', count: inventory.harvests.parsnip, color: CONFIG.crops.parsnip.ripeColor },
            { type: 'harvest', key: 'berry', label: 'Berry Crop', count: inventory.harvests.berry, color: CONFIG.crops.berry.ripeColor },
            { type: 'harvest', key: 'pumpkin', label: 'Pumpkin Crop', count: inventory.harvests.pumpkin, color: CONFIG.crops.pumpkin.ripeColor }
        ];

        for (let i = 0; i < 6; i++) {
            const sx = startSlotX + i * (slotSize + 8);
            const sy = startSlotY;

            // Highlight selected slot
            if (input.selectedSlot === i) {
                ctx.strokeStyle = '#e1b12c';
                ctx.lineWidth = 3;
            } else {
                ctx.strokeStyle = '#dfe4ea';
                ctx.lineWidth = 2;
            }

            ctx.fillStyle = input.selectedSlot === i ? '#fff6e0' : '#f5f6fa';
            ctx.beginPath();
            ctx.roundRect(sx, sy, slotSize, slotSize, 8);
            ctx.fill();
            ctx.stroke();

            // Draw item icon hint inside slot
            const item = slotItems[i];
            ctx.fillStyle = item.color;
            ctx.beginPath();
            ctx.arc(sx + slotSize / 2, sy + slotSize / 2 - 4, 14, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#2d3436';
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // Count badge
            ctx.font = 'bold 11px sans-serif';
            ctx.fillStyle = '#2f3640';
            ctx.textAlign = 'center';
            ctx.fillText(`${item.count}`, sx + slotSize / 2, sy + slotSize - 6);

            // Hotbar number key hint (1-6)
            ctx.font = '10px sans-serif';
            ctx.fillStyle = '#b2bec3';
            ctx.textAlign = 'left';
            ctx.fillText(`${i + 1}`, sx + 6, sy + 14);
        }

        // Instructions banner at bottom left
        ctx.font = 'bold 12px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.fillText('🖱️ Click bed to Water / Plant / Harvest | [SPACE] Advance Day | [1-6] Select Hotbar', 25, CONFIG.canvasHeight - 15);

        ctx.restore();
    }
};
