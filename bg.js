(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (reduce || !fine) return;

  var canvas = document.createElement('canvas');
  canvas.className = 'bg_canvas';
  document.body.prepend(canvas);
  var ctx = canvas.getContext('2d');

  var SPACING = 30;
  var RADIUS = 170;
  var dots = [];
  var width, height, dpr;
  var target = { x: -1000, y: -1000 };
  var pos = { x: -1000, y: -1000 };

  function resize() {
    dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (var y = SPACING / 2; y < height; y += SPACING) {
      for (var x = SPACING / 2; x < width; x += SPACING) {
        dots.push({ x: x, y: y });
      }
    }
  }

  function draw() {
    pos.x += (target.x - pos.x) * 0.12;
    pos.y += (target.y - pos.y) * 0.12;
    ctx.clearRect(0, 0, width, height);
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var dx = d.x - pos.x;
      var dy = d.y - pos.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var t = Math.max(0, 1 - dist / RADIUS);
      t = t * t;
      var push = t * 7;
      var px = d.x + (dist ? (dx / dist) * push : 0);
      var py = d.y + (dist ? (dy / dist) * push : 0);
      ctx.fillStyle = 'rgba(143, 179, 217,' + (0.07 + t * 0.6) + ')';
      ctx.beginPath();
      ctx.arc(px, py, 1.2 + t * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('mousemove', function (e) {
    target.x = e.clientX;
    target.y = e.clientY;
  });
  document.addEventListener('mouseleave', function () {
    target.x = -1000;
    target.y = -1000;
  });
  window.addEventListener('resize', resize);

  resize();
  requestAnimationFrame(draw);
})();
