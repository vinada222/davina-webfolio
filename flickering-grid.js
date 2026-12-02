(() => {
  const squareSize = 4;
  const gridGap = 6;
  const maxOpacity = 0.5;
  const flickerChance = 0.1;

  document.querySelectorAll('[data-flickering-grid]').forEach(canvas => {
    const context = canvas.getContext('2d');
    if (!context){
      console.error('Could not initialize a flickering grid canvas.');
      return;
    }

    let colors = [];
    let width = 0;
    let height = 0;
    let cells = [];
    let animationFrame = 0;
    const fadeBottom = canvas.hasAttribute('data-fade-bottom')
      ? Math.max(0, Number(canvas.dataset.fadeBottom) || 0)
      : 140;

    function updateColors(){
      const styles = getComputedStyle(document.body);
      colors = [
        styles.getPropertyValue('--strawberry-bright').trim() || '#FF7396',
        styles.getPropertyValue('--blush').trim() || '#FFB8C9'
      ];
    }

    const themeObserver = new MutationObserver(updateColors);
    themeObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });

    function draw(){
      context.clearRect(0, 0, width, height);
      const fadeHeight = Math.min(fadeBottom, height * 0.25);
      const fadeStart = height - fadeHeight;

      cells.forEach(cell => {
        if (Math.random() < flickerChance){
          cell.targetOpacity = Math.random() * maxOpacity;
        }

        cell.opacity += (cell.targetOpacity - cell.opacity) * 0.12;

        const fadeRatio = fadeHeight === 0 || cell.y <= fadeStart
          ? 1
          : Math.max(0, (height - cell.y) / fadeHeight);
        context.fillStyle = colors[cell.colorIndex];
        context.globalAlpha = cell.opacity * fadeRatio;
        context.fillRect(cell.x, cell.y, squareSize, squareSize);
      });

      context.globalAlpha = 1;
      animationFrame = window.requestAnimationFrame(draw);
    }

    function resize(){
      if (animationFrame){
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }

      const bounds = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      updateColors();
      cells = [];
      for (let y = 0; y < height; y += squareSize + gridGap){
        for (let x = 0; x < width; x += squareSize + gridGap){
          const opacity = Math.random() * maxOpacity;
          const colorIndex = Math.random() < 0.3 ? 0 : 1;
          cells.push({ x, y, opacity, targetOpacity: opacity, colorIndex });
        }
      }

      draw();
    }

    window.addEventListener('resize', resize, { passive: true });
    if ('ResizeObserver' in window){
      new ResizeObserver(resize).observe(canvas);
    }
    resize();
  });
})();
