const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');

function draw() {
  if (!context) return;
  const { width, height } = canvas.getBoundingClientRect();
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  context.setTransform(ratio, 0, 0, ratio, width * ratio / 2, height * ratio / 2);

  const scale = Math.min(width, height) / 350;
  context.scale(scale, scale);
  context.rotate(-0.44);

  const gradient = context.createLinearGradient(-152, 105, 152, -105);
  gradient.addColorStop(0, '#3973ff');
  gradient.addColorStop(0.48, '#a7d3ff');
  gradient.addColorStop(1, '#6274ff');

  for (let strand = 0; strand < 26; strand++) {
    const phase = strand * Math.PI * 2 / 26;
    context.beginPath();
    for (let step = 0; step <= 420; step++) {
      const angle = step / 420 * Math.PI * 2;
      const tube = phase + 3 * angle;
      const x = (142 + 14 * Math.cos(tube)) * Math.cos(angle);
      const y = (98 + 19 * Math.sin(tube)) * Math.sin(2 * angle) * 0.74
        + 14 * Math.cos(tube) * Math.cos(2 * angle);
      if (step === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.strokeStyle = gradient;
    context.globalAlpha = 0.49 + 0.42 * strand / 25;
    context.lineWidth = 0.9;
    context.stroke();
  }
}
new ResizeObserver(draw).observe(canvas);
