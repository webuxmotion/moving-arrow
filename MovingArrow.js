class MovingArrow extends Arrow {
  constructor(params) {
    super(params);
    this.vx = 0;
    this.vy = 0;
    this.force = params?.force || 0.01;
  }

  follow(target) {
    const dx = target.x - this.x;
    const dy = target.y - this.y;
    const angle = Math.atan2(dy, dx);
    const ax = Math.cos(angle) * this.force;
    const ay = Math.sin(angle) * this.force;

    this.angle = angle;
    this.vx += ax;
    this.vy += ay;
    this.x += this.vx;
    this.y += this.vy;
  }
}