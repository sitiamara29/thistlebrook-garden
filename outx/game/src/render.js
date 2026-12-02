import { CONFIG } from './config.js';

export const Render = {
    drawBackground(ctx, season) {
        ctx.save();
        const tint = CONFIG.seasonTints[season] || CONFIG.seasonTints.Spring;
        
        // Sky background gradient
        const grad = ctx.createLinearGradient(0, 0, 0, CONFIG.canvasHeight);
        grad.addColorStop(0, tint.sky);
        grad.addColorStop(1, '#ffffff');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        // Ground / Farm floor area
        ctx.fillStyle = '#f0dfc8';
        ctx.fillRect(0, CONFIG.gridOffsetY - 20, CONFIG.canvasWidth, CONFIG.canvasHeight - CONFIG.gridOffsetY + 20);

        // Ambient overlay
        ctx.fillStyle = tint.ambient;
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        ctx.restore();
    },

    drawTitleScreen(ctx) {
        ctx.save();

        // Decorative banner box
        const boxW = 600;
        const boxH = 340;
        const boxX = (CONFIG.canvasWidth - boxW) / 2;
        const boxY = (CONFIG.canvasHeight - boxH) / 2;

        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.strokeStyle = '#e1b12c';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 20);
        ctx.fill();
        ctx.stroke();

        // Title
        ctx.fillStyle = '#2f3640';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('🌿 THISTLEBROOK 🌿', CONFIG.canvasWidth / 2, boxY + 70);

        ctx.font = 'italic 18px sans-serif';
        ctx.fillStyle = '#718093';
        ctx.fillText('A Cozy Seasonal Farming Journey', CONFIG.canvasWidth / 2, boxY + 105);

        // Instructions
        ctx.font = '15px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.fillText('• Plant seeds, water beds, and harvest ripe crops.', CONFIG.canvasWidth / 2, boxY + 160);
        ctx.fillText('• Advance through the 4 seasons and build your farming empire.', CONFIG.canvasWidth / 2, boxY + 190);
        ctx.fillText('• Buy new seeds at the shop and expand your wealth!', CONFIG.canvasWidth / 2, boxY + 220);

        // Prompt
        ctx.fillStyle = '#e1b12c';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('Press [ENTER] or Click to Start Playing', CONFIG.canvasWidth / 2, boxY + 285);

        ctx.restore();
    },

    drawWorld(ctx, world, input) {
        const startX = CONFIG.gridOffsetX;
        const startY = CONFIG.gridOffsetY;
        const size = CONFIG.tileSize;

        ctx.save();
        for (const tile of world.tiles) {
            const tx = startX + tile.col * size;
            const ty = startY + tile.row * size;

            // Soil Bed background
            if (tile.moist) {
                ctx.fillStyle = '#5c3a21'; // darker wet soil
            } else {
                ctx.fillStyle = '#8b5a2b'; // dry soil
            }

            ctx.strokeStyle = '#3e2723';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.roundRect(tx + 4, ty + 4, size - 8, size - 8, 8);
            ctx.fill();
            ctx.stroke();

            // Draw crop if present
            if (tile.crop) {
                const cropType = tile.crop.type;
                const stage = tile.crop.stage;
                const cx = tx + size / 2;
                const cy = ty + size / 2;

                if (stage === 0) {
                    // Seed stage: small seed dot
                    ctx.fillStyle = CONFIG.crops[cropType].seedColor || '#8e44ad';
                    ctx.beginPath();
                    ctx.arc(cx, cy + 8, 5, 0, Math.PI * 2);
                    ctx.fill();
                } else if (stage === 1 || stage === 2) {
                    // Sprout / Small plant: green stem with two leaves
                    ctx.fillStyle = '#27ae60';
                    ctx.beginPath();
                    ctx.ellipse(cx - 6, cy + 2, 8, 4, -0.4, 0, Math.PI * 2);
                    ctx.ellipse(cx + 6, cy + 2, 8, 4, 0.4, 0, Math.PI * 2);
                    ctx.fill();
                    // Stem
                    ctx.strokeStyle = '#27ae60';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(cx, cy + 12);
                    ctx.quadraticCurveTo(cx, cy - 2, cx, cy - 6);
                    ctx.stroke();
                } else if (stage === 3) {
                    // Growing plant stage
                    if (cropType === 'parsnip') {
                        ctx.fillStyle = '#f1c27d';
                        ctx.beginPath();
                        ctx.moveTo(cx, cy - 10);
                        ctx.lineTo(cx - 10, cy + 10);
                        ctx.lineTo(cx + 10, cy + 10);
                        ctx.closePath();
                        ctx.fill();
                    } else if (cropType === 'berry') {
                        ctx.fillStyle = '#27ae60';
                        ctx.beginPath();
                        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.fillStyle = '#ff6b81';
                        ctx.beginPath();
                        ctx.arc(cx - 4, cy - 2, 4, 0, Math.PI * 2);
                        ctx.arc(cx + 4, cy + 2, 4, 0, Math.PI * 2);
                        ctx.fill();
                    } else if (cropType === 'pumpkin') {
                        ctx.fillStyle = '#e67e22';
                        ctx.beginPath();
                        ctx.arc(cx, cy + 2, 14, 0, Math.PI * 2);
                        ctx.fill();
                    }
                } else {
                    // Ripe crop (stage >= 4)
                    if (cropType === 'parsnip') {
                        // Tapering white root with green leafy top
                        ctx.fillStyle = '#27ae60';
                        ctx.beginPath();
                        ctx.moveTo(cx, cy - 18);
                        ctx.lineTo(cx - 12, cy - 8);
                        ctx.lineTo(cx + 12, cy - 8);
                        ctx.closePath();
                        ctx.fill();

                        ctx.fillStyle = '#f8f9fa';
                        ctx.strokeStyle = '#ced6e0';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.moveTo(cx - 8, cy - 8);
                        ctx.lineTo(cx + 8, cy - 8);
                        ctx.lineTo(cx + 4, cy + 20);
                        ctx.lineTo(cx - 4, cy + 20);
                        ctx.closePath();
                        ctx.fill();
                        ctx.stroke();
                    } else if (cropType === 'berry') {
                        // Green stem with pink/red berries clustered
                        ctx.strokeStyle = '#27ae60';
                        ctx.lineWidth = 4;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy + 16);
                        ctx.lineTo(cx, cy - 4);
                        ctx.stroke();

                        // Berry clusters
                        const berryColors = ['#ff4757', '#ff6b81', '#ff7f50'];
                        for (let b = 0; b < 5; b++) {
                            const angle = (b * Math.PI * 2) / 5;
                            const bx = cx + Math.cos(angle) * 9;
                            const by = (cy - 6) + Math.sin(angle) * 8;
                            ctx.fillStyle = berryColors[b % berryColors.length];
                            ctx.beginPath();
                            ctx.arc(bx, by, 7, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = '#c0392b';
                            ctx.lineWidth = 1.5;
                            ctx.stroke();
                        }
                    } else if (cropType === 'pumpkin') {
                        // Orange ribbed pumpkin with curled vine
                        ctx.fillStyle = '#e67e22';
                        ctx.strokeStyle = '#d35400';
                        ctx.lineWidth = 2.5;
                        ctx.beginPath();
                        ctx.ellipse(cx, cy + 4, 18, 14, 0, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();

                        // Rib segments
                        ctx.strokeStyle = '#d35400';
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(cx, cy - 10);
                        ctx.lineTo(cx, cy + 18);
                        ctx.moveTo(cx - 8, cy - 8);
                        ctx.quadraticCurveTo(cx - 4, cy + 4, cx - 8, cy + 16);
                        ctx.moveTo(cx + 8, cy - 8);
                        ctx.quadraticCurveTo(cx + 4, cy + 4, cx + 8, cy + 16);
                        ctx.stroke();

                        // Stem and curled vine
                        ctx.fillStyle = '#27ae60';
                        ctx.fillRect(cx - 3, cy - 16, 6, 8);
                        ctx.strokeStyle = '#27ae60';
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        ctx.arc(cx + 8, cy - 14, 5, 0, Math.PI * 1.5);
                        ctx.stroke();
                    }

                    // Ripe sparkle
                    ctx.fillStyle = '#fff';
                    ctx.font = 'bold 16px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('✨', cx, cy - 20);
                }
            }
        }
        ctx.restore();
    },

    drawWateringCanCursor(ctx, input) {
        const mx = input.canvasX !== undefined ? input.canvasX : CONFIG.canvasWidth / 2;
        const my = input.canvasY !== undefined ? input.canvasY : CONFIG.canvasHeight / 2;

        ctx.save();

        // Draw highlighted tile border under cursor if within grid
        const startX = CONFIG.gridOffsetX;
        const startY = CONFIG.gridOffsetY;
        const size = CONFIG.tileSize;
        const col = Math.floor((mx - startX) / size);
        const row = Math.floor((my - startY) / size);

        if (col >= 0 && col < CONFIG.gridCols && row >= 0 && row < CONFIG.gridRows) {
            const tx = startX + col * size;
            const ty = startY + row * size;
            ctx.strokeStyle = '#f1c40f';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.roundRect(tx + 2, ty + 2, size - 4, size - 4, 10);
            ctx.stroke();
        }

        // Draw distinct orange watering can at cursor position (mx + 12, my - 12)
        const cx = mx + 16;
        const cy = my - 16;

        // Can body
        ctx.fillStyle = '#e67e22';
        ctx.strokeStyle = '#d35400';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - 10, cy - 4, 22, 16, 4);
        ctx.fill();
        ctx.stroke();

        // Handle
        ctx.strokeStyle = '#d35400';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(cx - 10, cy + 4, 8, Math.PI * 0.5, Math.PI * 1.5);
        ctx.stroke();

        // Sprout / Spout nozzle
        ctx.beginPath();
        ctx.moveTo(cx + 12, cy);
        ctx.lineTo(cx + 24, cy - 8);
        ctx.lineTo(cx + 24, cy - 4);
        ctx.lineTo(cx + 12, cy + 4);
        ctx.closePath();
        ctx.fillStyle = '#d35400';
        ctx.fill();
        ctx.stroke();

        // Water droplets coming out of spout
        ctx.fillStyle = '#3498db';
        ctx.beginPath();
        ctx.arc(cx + 28, cy - 2, 3, 0, Math.PI * 2);
        ctx.arc(cx + 32, cy + 4, 2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
    },

    drawSummaryScreen(ctx, inventory, seasons) {
        ctx.save();
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, CONFIG.canvasWidth, CONFIG.canvasHeight);

        const boxW = 520;
        const boxH = 380;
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

        const yearNum = seasons.year !== undefined ? seasons.year : 1;
        ctx.font = '16px sans-serif';
        ctx.fillStyle = '#57606f';
        ctx.fillText(`You finished Year ${yearNum} with dedication and care.`, CONFIG.canvasWidth / 2, boxY + 90);

        // Large Harvest Total
        ctx.fillStyle = '#f1c40f';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText(`Total Harvests: ${inventory.totalHarvestCount || 0}`, CONFIG.canvasWidth / 2, boxY + 140);

        // Breakdown
        ctx.font = '15px sans-serif';
        ctx.fillStyle = '#2d3436';
        ctx.fillText(`Parsnips: ${inventory.harvests.parsnip}  |  Thistleberries: ${inventory.harvests.berry}  |  Sun-Pumpkins: ${inventory.harvests.pumpkin}`, CONFIG.canvasWidth / 2, boxY + 185);

        ctx.fillStyle = '#e67e22';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText(`Final Coin Balance: 🪙 ${inventory.coins}`, CONFIG.canvasWidth / 2, boxY + 235);

        ctx.fillStyle = '#718093';
        ctx.font = 'bold 14px sans-serif';
        ctx.fillText('Press [ENTER] or Click to Continue to Next Year', CONFIG.canvasWidth / 2, boxY + 310);

        ctx.restore();
    }
};
