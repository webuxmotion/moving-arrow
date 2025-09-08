const canvas = document.getElementById("app");
//resizeCanvas();
const ctx = canvas.getContext("2d");
const mouse = getMouse(canvas);

const arrows = getArrows();

(function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  arrows.forEach((arrow) => {
    arrow.follow(mouse);
    arrow.draw(ctx);
  });

  requestAnimationFrame(animate);
})();

function getArrows() {
  const arrows = [];
  for (let i = 0; i < 1000; i++) {
    const arrow = new MovingArrow();
    arrow.x = Math.random() * canvas.width;
    arrow.y = Math.random() * canvas.height;

    arrows.push(arrow);
  }
  return arrows;
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}