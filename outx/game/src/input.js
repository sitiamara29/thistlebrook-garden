export const input = {
    x: 0,
    y: 0,
    canvasX: 0,
    canvasY: 0,
    isMouseDown: false,
    wasMouseClicked: false,
    keys: {},
    keysPressed: {},
    selectedSlot: 0, // 0 to 5

    init(canvas) {
        window.addEventListener('mousemove', e => {
            const rect = canvas.getBoundingClientRect();
            input.x = e.clientX - rect.left;
            input.y = e.clientY - rect.top;
            input.canvasX = (input.x / rect.width) * canvas.width;
            input.canvasY = (input.y / rect.height) * canvas.height;
        });

        window.addEventListener('mousedown', e => {
            if (e.button === 0) {
                input.isMouseDown = true;
                input.wasMouseClicked = true;
            }
        });

        window.addEventListener('mouseup', e => {
            if (e.button === 0) {
                input.isMouseDown = false;
            }
        });

        window.addEventListener('keydown', e => {
            if (!input.keys[e.code]) {
                input.keysPressed[e.code] = true;
            }
            input.keys[e.code] = true;

            // Hotbar selection 1-6
            if (['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'].includes(e.code)) {
                input.selectedSlot = parseInt(e.code.replace('Digit', '')) - 1;
            }
        });

        window.addEventListener('keyup', e => {
            input.keys[e.code] = false;
        });
    },

    clearFrame() {
        input.wasMouseClicked = false;
        input.keysPressed = {};
    }
};
