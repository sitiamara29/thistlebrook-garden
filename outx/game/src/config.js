export const CONFIG = {
    canvasWidth: 960,
    canvasHeight: 540,
    gridCols: 8,
    gridRows: 5,
    tileSize: 72,
    gridOffsetX: 180,
    gridOffsetY: 120,

    startingCoins: 50,
    daysPerSeason: 10,
    seasons: ['Spring', 'Summer', 'Autumn', 'Winter'],

    crops: {
        parsnip: {
            id: 'parsnip',
            name: 'Parsnip',
            seedCost: 10,
            sellValue: 25,
            growthDays: 3,
            color: '#eccc68',
            ripeColor: '#f1f2f6',
            seedColor: '#b8860b'
        },
        berry: {
            id: 'berry',
            name: 'Thistleberry',
            seedCost: 20,
            sellValue: 55,
            growthDays: 5,
            color: '#ff6b81',
            ripeColor: '#ff4757',
            seedColor: '#cd5c5c'
        },
        pumpkin: {
            id: 'pumpkin',
            name: 'Sun-Pumpkin',
            seedCost: 40,
            sellValue: 120,
            growthDays: 8,
            color: '#ffa502',
            ripeColor: '#ff7f50',
            seedColor: '#d2691e'
        }
    },

    seasonMultipliers: {
        Spring: 1.0,
        Summer: 1.2,
        Autumn: 0.8,
        Winter: 0.0 // paused
    },

    seasonTints: {
        Spring: { sky: '#dff9fb', ambient: 'rgba(255,255,255,0)' },
        Summer: { sky: '#c7ecee', ambient: 'rgba(255,230,100,0.08)' },
        Autumn: { sky: '#fab1a0', ambient: 'rgba(211, 84, 0, 0.12)' },
        Winter: { sky: '#d1d8e0', ambient: 'rgba(200, 220, 255, 0.25)' }
    }
};
