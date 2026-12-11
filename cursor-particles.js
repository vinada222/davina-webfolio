(() => {
  const canvas = document.getElementById('cursorParticleCanvas');
  if (!(canvas instanceof HTMLCanvasElement)){
    throw new Error('Cursor particle canvas is missing from this page.');
  }
  const photoLightbox = document.getElementById('photoLightbox');

  const context = canvas.getContext('2d');
  if (!context){
    throw new Error('Could not initialize the cursor particle canvas.');
  }

  const colors = [
    [247, 239, 221],
    [255, 184, 201],
    [255, 115, 150]
  ];
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionScale = prefersReducedMotion ? 0.45 : 1;
  const particles = [];
  const maxParticles = 1900;
  const spawnInterval = prefersReducedMotion ? 42 : 24; // Lower this value to spawn particles more often.
  const sparkleRatio = prefersReducedMotion ? 0.14 : 0.35; // Raise this value to create more four-point stars.
  const particleLifetime = 5000;
  let viewportWidth = window.innerWidth;
  let viewportHeight = window.innerHeight;
  let pixelRatio = 1;
  let lastSpawnTime = -spawnInterval;
  let lastFrameTime = 0;
  let animationFrame = null;

  function resizeCanvas(){
    pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    viewportWidth = window.innerWidth;
    viewportHeight = window.innerHeight;
    canvas.width = Math.round(viewportWidth * pixelRatio);
    canvas.height = Math.round(viewportHeight * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function spawnParticle(x, y, bornAt){
    const color = colors[Math.floor(Math.random() * colors.length)];
    const angle = Math.random() * Math.PI * 2;
    const speed = (0.015 + Math.random() * 0.045) * motionScale;
    const isStar = Math.random() < sparkleRatio;
    const size = isStar ? 4 + Math.random() * 6 : 1.5 + Math.random() * 2.6;

    particles.push({
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.018 * motionScale,
      size,
      color,
      isStar,
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.003 * motionScale,
      twinklePhase: Math.random() * Math.PI * 2,
      lifetime: particleLifetime,
      bornAt
    });

    if (particles.length > maxParticles){
      particles.shift();
    }
  }

  function drawFourPointStar(x, y, size, rotation){
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.beginPath();
    context.moveTo(0, -size);
    context.quadraticCurveTo(size * 0.12, -size * 0.12, size, 0);
    context.quadraticCurveTo(size * 0.12, size * 0.12, 0, size);
    context.quadraticCurveTo(-size * 0.12, size * 0.12, -size, 0);
    context.quadraticCurveTo(-size * 0.12, -size * 0.12, 0, -size);
    context.closePath();
    context.fill();
    context.restore();
  }

  function render(now){
    const delta = lastFrameTime ? Math.min(now - lastFrameTime, 32) : 16;
    lastFrameTime = now;
    context.clearRect(0, 0, viewportWidth, viewportHeight);

    for (let index = particles.length - 1; index >= 0; index -= 1){
      const particle = particles[index];
      const age = now - particle.bornAt;
      const progress = age / particle.lifetime;
      if (progress >= 1){
        particles.splice(index, 1);
        continue;
      }

      particle.x += particle.vx * delta;
      particle.y += particle.vy * delta;
      particle.rotation += particle.rotationSpeed * delta;

      const fade = 1 - progress;
      const twinkleWave = Math.sin(age * 0.018 + particle.twinklePhase);
      const twinkle = prefersReducedMotion ? 0.9 + 0.1 * twinkleWave : 0.7 + 0.3 * twinkleWave;
      const size = particle.size * (1 - progress * 0.65);
      const [red, green, blue] = particle.color;

      context.save();
      context.globalAlpha = fade * twinkle;
      context.fillStyle = `rgb(${red}, ${green}, ${blue})`;
      context.shadowColor = `rgba(${red}, ${green}, ${blue}, 0.8)`;
      context.shadowBlur = size * (particle.isStar ? 3.8 : 2.8);

      if (particle.isStar){
        drawFourPointStar(particle.x, particle.y, size, particle.rotation);
      } else {
        context.beginPath();
        context.arc(particle.x, particle.y, size, 0, Math.PI * 2);
        context.fill();
      }
      context.restore();
    }

    if (particles.length){
      animationFrame = window.requestAnimationFrame(render);
    } else {
      animationFrame = null;
      lastFrameTime = 0;
    }
  }

  function clearParticleTrail(){
    if (!particles.length && animationFrame === null) return;
    particles.length = 0;
    context.clearRect(0, 0, viewportWidth, viewportHeight);
    if (animationFrame !== null){
      window.cancelAnimationFrame(animationFrame);
    }
    animationFrame = null;
    lastFrameTime = 0;
  }

  function handleMouseMove(event){
    if (photoLightbox?.open){
      clearParticleTrail();
      return;
    }

    const now = performance.now();
    if (now - lastSpawnTime < spawnInterval) return;
    lastSpawnTime = now;

    const count = prefersReducedMotion ? 1 : 1 + Math.floor(Math.random() * 3);
    for (let index = 0; index < count; index += 1){
      spawnParticle(event.clientX, event.clientY, now);
    }

    if (animationFrame === null){
      animationFrame = window.requestAnimationFrame(render);
    }
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('photo-lightbox-open', clearParticleTrail);

  window.addEventListener('mousemove', handleMouseMove, { passive: true });
})();
