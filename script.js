const svg = document.getElementById('svgCanvas');
let drawing = false;
let path = null;
let d = "";

// Utility: get mouse coords relative to SVG
function getMousePosition(evt) {
  const rect = svg.getBoundingClientRect();
  return {
    x: evt.clientX - rect.left,
    y: evt.clientY - rect.top
  };
}

svg.addEventListener('mousedown', function(e) {
  drawing = true;
  const pos = getMousePosition(e);
  d = `M${pos.x},${pos.y}`;
  path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('stroke', '#2196f3');
  path.setAttribute('stroke-width', 3);
  path.setAttribute('fill', 'none');
  path.setAttribute('d', d);
  svg.appendChild(path);
});

svg.addEventListener('mousemove', function(e) {
  if (!drawing) return;
  const pos = getMousePosition(e);
  d += ` L${pos.x},${pos.y}`;
  path.setAttribute('d', d);
});

svg.addEventListener('mouseup', function(e) {
  drawing = false;
});

svg.addEventListener('mouseleave', function(e) {
  drawing = false;
});