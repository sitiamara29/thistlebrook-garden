import { CONFIG } from './config.js';

export const Render = {
    drawBackground(ctx, season) {
        // Season-based background sky & ground colors
        let skyGradient = ctx.createLinearGradient(0, 0, 0, CONFIG.canvasHeight);
        let groundColor = '#3b7a57';

        if (season === 'Spring') {
            skyGradient.addColorStop(0, '#a8e6cf');
            skyGradient.addColorStop(1, '#dcedc1');
            groundColor = '#4e9f3d';
        } else if (season === 'Summer') {
            skyGradient.addColorStop(0, '#85dcba');
            skyGradient.addColorStop(1, '#e8a87c');
            groundColor = '#388e3c';
        } else if (season === 'Autumn') {
            skyGradient.addColorStop(0, '#f8b195');
            skyGradient.addColorStop(1, '#c06c84');
            groundColor = '#a0522d';
        } else if (season === 'Winter') {
            skyGradient.addColorStop(0, '#c9d6ff');
            skyGradient.addColorStop(1, '#e2e8f0');
            groundColor = '#94a3b8';
        }

        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        // Ground area
        ctx.fillStyle = groundColor;
        ctx.fillRect(0, 180, CONFIG.canvasWidth, CONFIG.canvasHeight - 180);

        // Winter snow flecks effect
        if (season === 'Winter') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
            for (let i = 0; i < 40; i++) {
                const px = (i * 37 + 13) % CONFIG.canvasWidth;
                const py = (i * 23 + 45) % CONFIG.canvasHeight;
                ctx.beginPath();
                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    },

    drawTitleScreen(ctx) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        // Title card box
        const boxW = 560;
        const boxH = 360;
        const boxX = (CONFIG.canvasWidth - boxW) / 2;
        const boxY = (CONFIG.canvasHeight - boxH) / 2;

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#2d3436';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 38px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌱 THISTLEBROOK 🌱', CONFIG.canvasWidth / 2, boxY + 70);

        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#57606f';
        ctx.fillText('A Cozy Seasonal Gardening & Farming Game', CONFIG.canvasWidth / 2, boxY + 110);

        ctx.font = '14px sans-serif';
        ctx.fillStyle = '#2f3640';
        ctx.fillText('• Click soil beds to water & plant seeds', CONFIG.canvasWidth / 2, boxY + 160);
        ctx.fillText('• Click ripe crops to harvest into your inventory', CONFIG.canvasWidth / 2, boxY + 190);
        ctx.fillText('• Press [SPACE] to advance day | Buy seeds & sell at shop', CONFIG.canvasWidth / 2, boxY + 220);

        // Pulsing start prompt
        ctx.font = 'bold 18px sans-serif';
        ctx.fillStyle = '#e1b12c';
        ctx.fillText('🖱️ CLICK ANYWHERE TO START FARMING', CONFIG.canvasWidth / 2, boxY + 300);

        ctx.restore();
    },

    drawWorld(ctx, world, input) {
        for (const tile of world.tiles) {
            this.drawTile(ctx, tile);
        }
    },

    drawTile(ctx, tile) {
        const x = tile.x;
        const y = tile.y;
        const size = tile.size;

        // Base soil / grass tile
        ctx.save();
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
        ctx.lineWidth = 1;

        if (tile.tilled) {
            ctx.fillStyle = tile.moist ? '#5c4033' : '#8b5a2b';
        } else {
            ctx.fillStyle = '#4e9f3d';
        }

        ctx.beginPath();
        ctx.roundRect(x + 4, y + 4, size - 8, size - 8, 6);
        ctx.fill();
        ctx.stroke();

        // Draw crop if present
        if (tile.crop) {
            this.drawCrop(ctx, tile);
        }
        ctx.restore();
    },

    drawCrop(ctx, tile) {
        const cx = tile.x + tile.size / 2;
        const cy = tile.y + tile.size / 2 + 6;
        const stage = tile.crop.stage;
        const type = tile.crop.type;
        const def = CONFIG.crops[type];
        if (!def) return;

        ctx.save();
        if (stage === 0) {
            // Seed mound
            ctx.fillStyle = '#3d2817';
            ctx.beginPath();
            ctx.ellipse(cx, cy, 8, 5, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#a67c52';
            ctx.beginPath();
            ctx.arc(cx, cy - 2, 3, 0, Math.PI * 2);
            ctx.fill();
        } else if (stage === 1) {
            // Sprout
            ctx.fillStyle = '#2ecc71';
            ctx.beginPath();
            ctx.ellipse(cx - 4, cy - 6, 5, 3, -0.4, 0, Math.PI * 2);
            ctx.ellipse(cx + 4, cy - 6, 5, 3, 0.4, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = '#27ae60';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx, cy - 8);
            ctx.stroke();
        } else if (stage === 2) {
            // Growing plant (distinct silhouettes)
            ctx.fillStyle = def.ripeColor || '#27ae60';
            ctx.strokeStyle = '#1e8449';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy - 12, 10, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (stage === 3) {
            // Budding plant
            ctx.fillStyle = def.ripeColor || '#f1c40f';
            ctx.strokeStyle = '#d4ac0d';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy - 16, 13, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            // Small blossom
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(cx, cy - 16, 5, 0, Math.PI * 2);
            ctx.fill();
        } else if (stage >= 4) {
            // Ripe Harvestable crop with rich silhouette
            ctx.fillStyle = def.ripeColor || '#e67e22';
            ctx.strokeStyle = '#b9770e';
            ctx.lineWidth = 2.5;

            if (type === 'parsnip') {
                // Carrot / Parsnip shape (conical root pointing down)
                ctx.beginPath();
                ctx.moveTo(cx - 8, cy - 22);
                ctx.lineTo(cx + 8, cy - 22);
                ctx.lineTo(cx, cy + 4);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                // Greens on top
                ctx.fillStyle = '#27ae60';
                ctx.beginPath();
                ctx.moveTo(cx, cy - 22);
                ctx.lineTo(cx - 10, cy - 32);
                ctx.lineTo(cx, cy - 26);
                ctx.lineTo(cx + 10, cy - 32);
                ctx.closePath();
                ctx.fill();
            } else if (type === 'berry') {
                // Cluster of berries
                for (let bx = -6; bx <= 6; bx += 6) {
                    for (let by = -22; by <= -12; by += 6) {
                        ctx.beginPath();
                        ctx.arc(cx + bx, cy + by, 6, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
                    }
                }
            } else if (type === 'pumpkin') {
                // Round ribbed pumpkin
                ctx.beginPath();
                ctx.ellipse(cx, cy - 12, 16, 13, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                // Stem
                ctx.fillStyle = '#27ae60';
                ctx.fillRect(cx - 3, cy - 28, 6, 6);
            } else {
                // Default ripe crop
                ctx.beginPath();
                ctx.arc(cx, cy - 14, 14, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }
        }
        ctx.restore();
    },

    drawWateringCanCursor(ctx, input) {
        const mx = input.canvasX;
        const my = input.canvasY;
        ctx.save();
        ctx.font = '20px sans-serif';
        ctx.fillText('🚿', mx + 12, my - 12);
        ctx.restore();
    },

    drawSummaryScreen(ctx, inventory, seasons) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        const boxW = 500;
        const boxH = 340;
        const boxX = (CONFIG.canvasWidth - boxW) / 2;
        const boxY = (CONFIG.canvasHeight - boxH) / 2;

        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#d4ac0d';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 16);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌟 YEAR COMPLETED! 🌟', CONFIG.canvasWidth / 2, boxY + 50);

        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#57606f';
        ctx.fillText(`You finished Year ${seasons.year} with dedication and care.`, CONFIG.canvasWidth / 2, boxY + 90);

        ctx.font = 'bold 20px sans-serif';
        ctx.fillStyle = '#d4ac0d';
        ctx.fillText(`Final Coins: 🪙 ${inventory.coins}`, CONFIG.canvasWidth / 2, boxY + 150);

        ctx.font = '15px sans-serif';
        ctx.fillStyle = '#2f3640';
        ctx.fillText(`Total Harvests & Sales: Thistlebrook thrives thanks to you!`, CONFIG.canvasWidth / 2, boxY + 200);

        ctx.font = 'bold 16px sans-serif';
        ctx.fillStyle = '#27ae60';
        ctx.fillText('PRESS [ENTER] OR CLICK TO START NEW YEAR', CONFIG.canvasWidth / 2, boxY + 280);

        ctx.restore();
    }
};
