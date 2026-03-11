document.addEventListener('DOMContentLoaded', () => {
  const generateBtn = document.getElementById('generateBtn');
  const downloadPng = document.getElementById('downloadPng');
  const downloadJpg = document.getElementById('downloadJpg');
  const input = document.getElementById('barcodeText');

  generateBtn.addEventListener('click', generateBarcode);
  downloadPng.addEventListener('click', () => downloadBarcode('png'));
  downloadJpg.addEventListener('click', () => downloadBarcode('jpg'));

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') generateBarcode();
  });
});

function generateBarcode(){
  const input = document.getElementById('barcodeText');
  const text = (input.value || '').trim();

  if(!text){
    alert('Please enter accession number');
    return;
  }

  const canvas = document.getElementById('barcode');
  const ctx = canvas.getContext('2d');

  const dpi = window.devicePixelRatio || 2; // higher resolution
  const maxWidth = Math.min(window.innerWidth - 40, 520);
  const scale = maxWidth / 520;

  const displayWidth = maxWidth;
  const displayHeight = 220 * scale;

  // High resolution canvas
  canvas.width = displayWidth * dpi;
  canvas.height = displayHeight * dpi;

  // Keep visual size same
  canvas.style.width = displayWidth + "px";
  canvas.style.height = displayHeight + "px";

  ctx.scale(dpi, dpi);

  ctx.clearRect(0,0,displayWidth,displayHeight);

  // background
  ctx.fillStyle = '#fff';
  ctx.fillRect(0,0,displayWidth,displayHeight);

  // border
  ctx.strokeStyle = '#222';
  ctx.lineWidth = 2 * scale;
  ctx.strokeRect(6*scale,6*scale,displayWidth-12*scale,displayHeight-12*scale);

  // header text
  ctx.fillStyle = '#000';
  ctx.font = `bold ${12*scale}px Arial`;
  ctx.textAlign = 'center';

  ctx.fillText(
    'NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY',
    displayWidth/2,
    30*scale
  );

  ctx.fillText(
    'STO. DOMINGO CAMPUS LIBRARY',
    displayWidth/2,
    50*scale
  );

  // temporary high-quality barcode canvas
  const tempCanvas = document.createElement('canvas');
  tempCanvas.width = 360 * scale * dpi;
  tempCanvas.height = 100 * scale * dpi;

  JsBarcode(tempCanvas, text, {
    format: 'CODE128',
    width: 2 * scale * dpi,
    height: 80 * scale * dpi,
    displayValue: true,
    fontSize: 16 * scale * dpi
  });

  const x = (displayWidth - (360 * scale)) / 2;
  ctx.drawImage(tempCanvas, x, 70 * scale, 360 * scale, 100 * scale);

  input.value = '';
  input.focus();
}

function downloadBarcode(type){
  const canvas = document.getElementById('barcode');
  if(!canvas) return;

  const link = document.createElement('a');

  if(type === 'png'){
    link.download = 'neust_barcode.png';
    link.href = canvas.toDataURL('image/png');
  } else {
    link.download = 'neust_barcode.jpg';
    link.href = canvas.toDataURL('image/jpeg', 1.0); // max quality
  }

  link.click();
}

// Disable right click
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

// Disable key shortcuts for DevTools
document.addEventListener('keydown', function(e) {

  // F12
  if (e.key === "F12") {
    e.preventDefault();
  }

  // Ctrl+Shift+I
  if (e.ctrlKey && e.shiftKey && e.key === "I") {
    e.preventDefault();
  }

  // Ctrl+Shift+J
  if (e.ctrlKey && e.shiftKey && e.key === "J") {
    e.preventDefault();
  }

  // Ctrl+U (view source)
  if (e.ctrlKey && e.key === "u") {
    e.preventDefault();
  }

});