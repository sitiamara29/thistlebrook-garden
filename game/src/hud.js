import { CONFIG } from './config.js';

export const HUD = {
    draw(ctx, inventory, seasons, input) {
        ctx.save();

        const currentSeason = seasons.getCurrentSeason();
        const dayInSeason = seasons.dayInSeason;
        const totalDays = seasons.daysPerSeason;
        const year = seasons.year;

        // Top Left: Calendar Wheel & Season Display
        const wheelX = 75;
        const wheelY = 75;
        const wheelRadius = 45;

        // Wheel background circle
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(wheelX, wheelY, wheelRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Rotating season pointer / indicator angle
        const seasonAngles = { 'Spring': 0, 'Summer': Math.PI / 2, 'Autumn': Math.PI, 'Winter': (3 * Math.PI) / 2 };
        const baseAngle = seasonAngles[currentSeason] || 0;
        const progressFraction = (dayInSeason - 1) / totalDays;
        const pointerAngle = baseAngle + progressFraction * (Math.PI / 2);

        // Draw season quadrants
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#dfe4ea';
        ctx.beginPath();
        ctx.moveTo(wheelX, wheelY);
        ctx.lineTo(wheelX + wheelRadius, wheelY);
        ctx.moveTo(wheelX, wheelY);
        ctx.lineTo(wheelX, wheelY + wheelRadius);
        ctx.moveTo(wheelX, wheelY);
        ctx.lineTo(wheelX - wheelRadius, wheelY);
        ctx.moveTo(wheelX, wheelY);
        ctx.lineTo(wheelX, wheelY - wheelRadius);
        ctx.stroke();

        // Rotating needle
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(wheelX, wheelY);
        ctx.lineTo(wheelX + Math.cos(pointerAngle) * (wheelRadius - 8), wheelY + Math.sin(pointerAngle) * (wheelRadius - 8));
        ctx.stroke();

        // Center pin
        ctx.fillStyle = '#2f3640';
        ctx.beginPath();
        ctx.arc(wheelX, wheelY, 5, 0, Math.PI * 2);
        ctx.fill();

        // Season & Day Text Box next to wheel
        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(135, 30, 240, 85, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText(`📅 Year ${year} — ${currentSeason}`, 150, 56);

        ctx.font = '13px sans-serif';
        ctx.fillStyle = '#57606f';
        ctx.fillText(`Day ${dayInSeason} of ${totalDays} in Season`, 150, 78);

        ctx.fillStyle = '#e1b12c';
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText('Press [SPACE] to Advance Day ⏩', 150, 102);

        // Top Right: Coin Balance with crisp coin icon
        const coinBoxW = 160;
        const coinBoxH = 50;
        const coinBoxX = CONFIG.canvasWidth - coinBoxW - 30;
        const coinBoxY = 30;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
        ctx.strokeStyle = '#f1c40f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(coinBoxX, coinBoxY, coinBoxW, coinBoxH, 10);
        ctx.fill();
        ctx.stroke();

        // Crisp gold coin icon
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.arc(coinBoxX + 24, coinBoxY + 25, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d35400';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🪙', coinBoxX + 24, coinBoxY + 29);

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(`${inventory.coins}`, coinBoxX + 50, coinBoxY + 31);

        // Shop Panel (Right side, below coins)
        const shopX = CONFIG.canvasWidth - 230;
        const shopY = 95;
        const shopW = 200;
        const shopH = 260;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.strokeStyle = '#b2bec3';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(shopX, shopY, shopW, shopH, 12);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🛒 SEED & CROP SHOP', shopX + shopW / 2, shopY + 26);
        ctx.textAlign = 'left';

        let itemY = shopY + 42;
        const cropKeys = Object.keys(CONFIG.crops);

        for (const key of cropKeys) {
            const def = CONFIG.crops[key];
            // Item row box
            ctx.fillStyle = '#f8f9fa';
            ctx.strokeStyle = '#dfe4ea';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.roundRect(shopX + 10, itemY, shopW - 20, 44, 6);
            ctx.fill();
            ctx.stroke();

            // Color indicator dot
            ctx.fillStyle = def.seedColor || '#27ae60';
            ctx.beginPath();
            ctx.arc(shopX + 28, itemY + 22, 10, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#2f3640';
            ctx.font = 'bold 12px sans-serif';
            ctx.fillText(def.name, shopX + 46, itemY + 18);
            ctx.fillStyle = '#d4ac0d';
            ctx.font = '11px sans-serif';
            ctx.fillText(`${def.seedCost}🪙 | sell ${def.sellValue}`, shopX + 46, itemY + 34);

            itemY += 50;
        }

        // Sell all button at bottom of shop
        ctx.fillStyle = '#f39c12';
        ctx.beginPath();
        ctx.roundRect(shopX + 10, itemY + 4, shopW - 20, 36, 8);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('💰 SELL ALL CROPS', shopX + shopW / 2, itemY + 27);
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
            ctx.arc(sx + slotSize / 2, sy + slotSize / 2 - 4, 12, 0, Math.PI * 2);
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
