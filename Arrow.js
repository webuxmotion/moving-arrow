class Arrow {
  constructor(params) {
    this.x = 0;
    this.y = 0;
    this.length = 50;
    this.angle = 0;
    this.color = params?.color || this.getColor();
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);

    ctx.strokeStyle = this.color;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-this.length, 0);
    ctx.stroke();

    ctx.moveTo(0, 0);
    ctx.lineTo(-10, -10);
    ctx.stroke();

    ctx.moveTo(0, 0);
    ctx.lineTo(-10, 10);
    ctx.stroke();

    ctx.restore();
  }

  getRandomNumber(max = 255) {
    return Math.floor(Math.random() * max);
  }

  getColor() {
    const rgb = {
      r: this.getRandomNumber(),
      g: this.getRandomNumber(),
      b: this.getRandomNumber(),
    };

    return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 1)`;
  }
}
