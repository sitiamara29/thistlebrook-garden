import { CONFIG } from './config.js';

export const Render = {
    drawBackground(ctx, season) {
        const tint = CONFIG.seasonTints[season] || CONFIG.seasonTints.Spring;
        ctx.fillStyle = tint.sky;
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        // Rolling hills background
        ctx.fillStyle = season === 'Winter' ? '#b2bec3' : '#a3cb38';
        ctx.beginPath();
        ctx.moveTo(0, 320);
        ctx.quadraticCurveTo(300, 260, 600, 310);
        ctx.quadraticCurveTo(800, 340, CONFIG.canvasWidth, 290);
        ctx.lineTo(CONFIG.canvasWidth, CONFIG.canvasHeight);
        ctx.lineTo(0, CONFIG.canvasHeight);
        ctx.fill();

        ctx.fillStyle = season === 'Winter' ? '#dfe6e9' : '#10ac84';
        ctx.beginPath();
        ctx.moveTo(0, 380);
        ctx.quadraticCurveTo(400, 340, CONFIG.canvasWidth, 370);
        ctx.lineTo(CONFIG.canvasWidth, CONFIG.canvasHeight);
        ctx.lineTo(0, CONFIG.canvasHeight);
        ctx.fill();

        ctx.fillStyle = tint.ambient;
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);
    },

    drawWorld(ctx, world, input) {
        const startX = CONFIG.gridOffsetX;
        const startY = CONFIG.gridOffsetY;
        const tileSize = CONFIG.tileSize;

        for (const tile of world.tiles) {
            const tx = startX + tile.col * tileSize;
            const ty = startY + tile.row * tileSize;

            ctx.save();
            ctx.fillStyle = tile.moist ? '#59381c' : '#8d5524';
            ctx.strokeStyle = '#3d2314';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(tx + 4, ty + 4, tileSize - 8, tileSize - 8, 8);
            ctx.fill();
            ctx.stroke();

            // Furrow lines
            ctx.strokeStyle = tile.moist ? '#3d2314' : '#6b3f18';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(tx + 12, ty + 20);
            ctx.lineTo(tx + tileSize - 12, ty + 20);
            ctx.moveTo(tx + 12, ty + 36);
            ctx.lineTo(tx + tileSize - 12, ty + 36);
            ctx.moveTo(tx + 12, ty + 52);
            ctx.lineTo(tx + tileSize - 12, ty + 52);
            ctx.stroke();

            const hoverTile = world.getTileAtCanvasPos(input.canvasX, input.canvasY);
            if (hoverTile === tile) {
                ctx.strokeStyle = '#ffeaa7';
                ctx.lineWidth = 3;
                ctx.strokeRect(tx + 2, ty + 2, tileSize - 4, tileSize - 4);
            }

            if (tile.crop) {
                Render.drawCrop(ctx, tx + tileSize / 2, ty + tileSize / 2, tile.crop);
            }

            ctx.restore();
        }
    },

    drawCrop(ctx, cx, cy, crop) {
        const def = CONFIG.crops[crop.type];
        if (!def) return;

        const stage = crop.stage;
        ctx.save();

        if (stage === 0) {
            ctx.fillStyle = def.seedColor;
            ctx.beginPath();
            ctx.arc(cx, cy + 10, 4, 0, Math.PI * 2);
            ctx.fill();
        } else if (stage === 1) {
            ctx.fillStyle = '#2ed573';
            ctx.beginPath();
            ctx.ellipse(cx, cy + 6, 4, 8, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = def.color;
            ctx.beginPath();
            ctx.arc(cx, cy - 2, 6, 0, Math.PI * 2);
            ctx.fill();
        } else if (stage === 2) {
            ctx.fillStyle = '#2ed573';
            ctx.fillRect(cx - 2, cy - 4, 4, 16);
            ctx.fillStyle = def.color;
            ctx.beginPath();
            ctx.arc(cx - 8, cy - 8, 8, 0, Math.PI * 2);
            ctx.arc(cx + 8, cy - 8, 8, 0, Math.PI * 2);
            ctx.arc(cx, cy - 14, 9, 0, Math.PI * 2);
            ctx.fill();
        } else if (stage === 3) {
            ctx.fillStyle = '#2ed573';
            ctx.fillRect(cx - 3, cy - 8, 6, 20);
            ctx.fillStyle = def.color;
            for (let i = 0; i < 4; i++) {
                const angle = (i * Math.PI / 2);
                ctx.beginPath();
                ctx.arc(cx + Math.cos(angle) * 10, cy - 10 + Math.sin(angle) * 6, 9, 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (stage >= 4) {
            ctx.fillStyle = '#2ed573';
            ctx.fillRect(cx - 4, cy - 10, 8, 22);

            ctx.fillStyle = def.ripeColor;
            ctx.beginPath();
            ctx.arc(cx, cy - 12, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#2f3640';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#fff';
            ctx.beginPath();
            ctx.arc(cx - 6, cy - 16, 3, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.restore();
    },

    drawWateringCanCursor(ctx, input) {
        const mx = input.canvasX;
        const my = input.canvasY;

        ctx.save();
        ctx.translate(mx + 10, my - 10);
        ctx.rotate(-0.2);

        ctx.fillStyle = '#0984e3';
        ctx.strokeStyle = '#2d3436';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-12, -8, 24, 18, 6);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(12, -2);
        ctx.lineTo(24, -12);
        ctx.lineTo(26, -8);
        ctx.lineTo(12, 4);
        ctx.fillStyle = '#74b9ff';
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(-12, 0, 8, Math.PI / 2, Math.PI * 1.5);
        ctx.stroke();

        ctx.restore();
    },

    drawTitleScreen(ctx) {
        ctx.fillStyle = '#1e272e';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        ctx.fillStyle = '#05c46b';
        ctx.beginPath();
        ctx.arc(480, 420, 250, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        ctx.font = 'bold 56px sans-serif';
        ctx.fillStyle = '#ffdd59';
        ctx.textAlign = 'center';
        ctx.fillText('THISTLEBROOK', CONFIG.canvasWidth / 2, 180);

        ctx.font = '22px sans-serif';
        ctx.fillStyle = '#dcdde1';
        ctx.fillText('A Season-Driven Cozy Gardening Sim', CONFIG.canvasWidth / 2, 230);

        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
        ctx.beginPath();
        ctx.roundRect(CONFIG.canvasWidth / 2 - 240, 280, 480, 140, 16);
        ctx.fill();

        ctx.font = 'bold 16px sans-serif';
        ctx.fillStyle = '#f5f6fa';
        ctx.fillText('CONTROLS:', CONFIG.canvasWidth / 2, 310);
        ctx.font = '15px sans-serif';
        ctx.fillStyle = '#dcdde1';
        ctx.fillText('• Mouse Click: Water soil, Plant seeds, Harvest ripe crops', CONFIG.canvasWidth / 2, 340);
        ctx.fillText('• Hotbar [1-6] or Shop: Select seeds & sell crops', CONFIG.canvasWidth / 2, 365);
        ctx.fillText('• [SPACEBAR]: Advance to Next Day', CONFIG.canvasWidth / 2, 390);

        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#55efc4';
        ctx.fillText('✨ CLICK ANYWHERE TO START GARDENING ✨', CONFIG.canvasWidth / 2, 470);
        ctx.textAlign = 'left';
    },

    drawSummaryScreen(ctx, inventory, seasons) {
        ctx.fillStyle = 'rgba(30, 39, 46, 0.85)';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        const boxW = 520;
        const boxH = 380;
        const boxX = (CONFIG.canvasWidth - boxW) / 2;
        const boxY = (CONFIG.canvasHeight - boxH) / 2;

        ctx.fillStyle = '#f5f6fa';
        ctx.strokeStyle = '#2f3640';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 16);
        ctx.fill();
        ctx.stroke();

        ctx.font = 'bold 28px sans-serif';
        ctx.fillStyle = '#2f3640';
        ctx.textAlign = 'center';
        ctx.fillText('🌾 YEAR COMPLETED! 🌾', CONFIG.canvasWidth / 2, boxY + 50);

        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#718093';
        ctx.fillText('You have completed all 4 seasons of Thistlebrook.', CONFIG.canvasWidth / 2, boxY + 85);

        ctx.fillStyle = '#edf2f7';
        ctx.beginPath();
        ctx.roundRect(boxX + 40, boxY + 110, boxW - 80, 150, 10);
        ctx.fill();

        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.fillText(`Total Crops Harvested: ${inventory.totalHarvestCount}`, CONFIG.canvasWidth / 2, boxY + 150);
        ctx.fillText(`Final Coin Wealth: 🪙 ${inventory.coins}`, CONFIG.canvasWidth / 2, boxY + 190);
        ctx.fillText(`Parsnips: ${inventory.harvests.parsnip} | Berries: ${inventory.harvests.berry} | Pumpkins: ${inventory.harvests.pumpkin}`, CONFIG.canvasWidth / 2, boxY + 230);

        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#0984e3';
        ctx.fillText('PRESS [ENTER] TO START A NEW YEAR', CONFIG.canvasWidth / 2, boxY + 320);

        ctx.textAlign = 'left';
    }
};
