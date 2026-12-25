// Rasterize once, independently of CSS background recoloring in mobile night modes.
function icon(width, height, draw) {
  const surface = document.createElement("canvas");
  surface.width = width * 3;
  surface.height = height * 3;
  const ctx = surface.getContext("2d");
  ctx.scale(3, 3);
  draw(ctx);
  return surface.toDataURL();
}

export const flagIcon = icon(72, 52, (ctx) => {
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 72, 52);
  ctx.fillStyle = "#fb4451";
  for (let y = 0; y < 52; y += 8) ctx.fillRect(0, y, 72, 4);
  ctx.fillStyle = "#205ace";
  ctx.fillRect(0, 0, 37, 28);
  ctx.fillStyle = "#fff";
  for (let x = 5; x < 37; x += 9)
    for (let y = 5; y < 28; y += 9) {
      ctx.beginPath();
      ctx.arc(x, y, 1.7, 0, Math.PI * 2);
      ctx.fill();
    }
});

function badge(top, bottom, symbol) {
  return icon(100, 100, (ctx) => {
    function disk(radius, ...colors) {
      const g = ctx.createLinearGradient(0, 0, 0, 100);
      colors.forEach((color, i) =>
        g.addColorStop(i / (colors.length - 1), color),
      );
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(50, 50, radius, 0, Math.PI * 2);
      ctx.fill();
    }
    disk(50, "#fffbcb", "#d39229", "#ffdd75");
    disk(45, "#975119", "#733c11");
    disk(42, top, bottom);
    ctx.beginPath();
    ctx.arc(50, 50, 37, 0, Math.PI * 2);
    ctx.setLineDash([3, 3]);
    ctx.strokeStyle = "#ffeca697";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.shadowColor = "#62290888";
    ctx.shadowOffsetY = 6;
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 7;
    if (symbol === "star") {
      const star = new Path2D(
        "M50 26 L58 42 L76 45 L63 57 L66 74 L50 66 L34 74 L37 57 L24 45 L42 42 Z",
      );
      ctx.lineWidth = 4;
      ctx.fillStyle = "#fff";
      ctx.fill(star);
      ctx.stroke(star);
    } else if (symbol === "done") {
      ctx.stroke(new Path2D("M31 51 L44 64 L70 37"));
    } else if (symbol === "lock") {
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = "#ffe39d";
      ctx.stroke(
        new Path2D(
          "M40 46 V39 A10 10 0 0 1 60 39 V46 M35 46 H65 Q69 46 69 50 V65 Q69 69 65 69 H35 Q31 69 31 65 V50 Q31 46 35 46 M50 56 V59",
        ),
      );
    }
  });
}
export const badges = {
  star: badge("#ffde43", "#ff8b00", "star"),
  done: badge("#9ad83c", "#289528", "done"),
  lock: badge("#586983", "#23334e", "lock"),
  book: badge("#586983", "#23334e", "book"),
};
