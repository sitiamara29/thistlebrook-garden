export class ParticleSystem {
    constructor() {
        this.particles = [];
        this.popups = []; // Floating text like "+25 🪙"
    }

    addSplash(x, y) {
        for (let i = 0; i < 12; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 1 + Math.random() * 3;
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 1,
                radius: 2 + Math.random() * 3,
                color: '#74b9ff',
                alpha: 1.0,
                life: 30
            });
        }
    }

    addHarvestPop(x, y, color) {
        for (let i = 0; i < 15; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = 2 + Math.random() * 4;
            this.particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2,
                radius: 3 + Math.random() * 4,
                color: color || '#55efc4',
                alpha: 1.0,
                life: 25
            });
        }
    }

    addPopup(x, y, text, color = '#f1c40f') {
        this.popups.push({
            x, y,
            text,
            color,
            vy: -1.2,
            alpha: 1.0,
            life: 45
        });
    }

    update() {
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.15; // gravity
            p.alpha = p.life / 30;
            p.life--;
            if (p.life <= 0) {
                this.particles.splice(i, 1);
            }
        }

        for (let i = this.popups.length - 1; i >= 0; i--) {
            const pop = this.popups[i];
            pop.y += pop.vy;
            pop.alpha = pop.life / 45;
            pop.life--;
            if (pop.life <= 0) {
                this.popups.splice(i, 1);
            }
        }
    }

    draw(ctx) {
        ctx.save();
        for (const p of this.particles) {
            ctx.globalAlpha = Math.max(0, p.alpha);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        for (const pop of this.popups) {
            ctx.globalAlpha = Math.max(0, pop.alpha);
            ctx.fillStyle = pop.color;
            ctx.strokeStyle = '#2d3436';
            ctx.lineWidth = 3;
            ctx.strokeText(pop.text, pop.x, pop.y);
            ctx.fillText(pop.text, pop.x, pop.y);
        }
        ctx.restore();
    }

    reset() {
        this.particles = [];
        this.popups = [];
    }
}
