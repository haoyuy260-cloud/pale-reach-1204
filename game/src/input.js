// Keyboard and mouse, reduced to two questions the loop asks every frame:
// what is held right now, and what was just pressed since the last frame.
export function createInput(target) {
  const input = {
    down: new Set(),
    pressed: new Set(),
    mouse: { x: 0, y: 0 },
    clicked: false,
    clickPos: null,
  };

  function onKeyDown(e) {
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
    if (!e.repeat) input.pressed.add(e.code);
    input.down.add(e.code);
  }

  function onKeyUp(e) {
    input.down.delete(e.code);
  }

  function onMouseMove(e) {
    input.mouse.x = e.clientX;
    input.mouse.y = e.clientY;
  }

  function onMouseDown(e) {
    input.clicked = true;
    input.clickPos = { x: e.clientX, y: e.clientY };
    input.mouse.x = e.clientX;
    input.mouse.y = e.clientY;
  }

  function onBlur() {
    input.down.clear();
    input.pressed.clear();
  }

  target.addEventListener('keydown', onKeyDown);
  target.addEventListener('keyup', onKeyUp);
  target.addEventListener('mousemove', onMouseMove);
  target.addEventListener('mousedown', onMouseDown);
  target.addEventListener('blur', onBlur);

  input.isDown = (code) => input.down.has(code);
  input.wasPressed = (code) => input.pressed.has(code);
  input.consumeClick = () => {
    const pos = input.clicked ? input.clickPos : null;
    input.clicked = false;
    input.clickPos = null;
    return pos;
  };
  input.endFrame = () => {
    input.pressed.clear();
    input.clicked = false;
    input.clickPos = null;
  };
  input.detach = () => {
    target.removeEventListener('keydown', onKeyDown);
    target.removeEventListener('keyup', onKeyUp);
    target.removeEventListener('mousemove', onMouseMove);
    target.removeEventListener('mousedown', onMouseDown);
    target.removeEventListener('blur', onBlur);
  };

  return input;
}
