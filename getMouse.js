function getMouse(canvas) {
  const mouse = {
    x: 0,
    y: 0,
    isPressed: false,
  };

  // Mouse move → update position
  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  // Mouse down → pressed
  canvas.addEventListener("mousedown", () => {
    mouse.isPressed = true;
  });

  // Mouse up → released
  canvas.addEventListener("mouseup", () => {
    mouse.isPressed = false;
  });

  // Mouse leaves canvas → reset pressed
  canvas.addEventListener("mouseleave", () => {
    mouse.isPressed = false;
  });

  return mouse;
}