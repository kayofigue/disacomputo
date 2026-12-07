import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  glow: string;
}

interface Star {
  x: number;
  y: number;
  size: number;
  baseOpacity: number;
  blinkSpeed: number;
  blinkPhase: number;
}

const COSMIC_COLORS = [
  { fill: 'rgba(0, 242, 254,', glow: 'rgba(0, 242, 254, 0.4)' },
  { fill: 'rgba(168, 85, 247,', glow: 'rgba(168, 85, 247, 0.4)' },
  { fill: 'rgba(59, 130, 246,', glow: 'rgba(59, 130, 246, 0.4)' },
  { fill: 'rgba(248, 250, 252,', glow: 'rgba(248, 250, 252, 0.5)' },
];

export const ParticleField = ({ className = '', density = 45 }: { className?: string; density?: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    let stars: Star[] = [];
    let time = 0;
    let lastWidth = 0;
    let logicalWidth = 0;
    let logicalHeight = 0;

    const initScene = (force = false) => {
      const width = canvas.offsetWidth;
      const height = canvas.offsetHeight;
      if (!width || !height) return;

      // En Chrome Android, ocultar/mostrar la barra de URL dispara resize vertical.
      // Ignoramos cambios puramente verticales pequeños para que el fondo no parpadee al hacer scroll.
      if (!force && lastWidth === width && Math.abs(logicalHeight - height) < 150) {
        return;
      }

      lastWidth = width;
      logicalWidth = width;
      logicalHeight = height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = window.innerWidth < 768;

      const starCount = isMobile ? 28 : 75;
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.5 + 0.4,
        baseOpacity: Math.random() * 0.6 + 0.2,
        blinkSpeed: Math.random() * 0.03 + 0.01,
        blinkPhase: Math.random() * Math.PI * 2,
      }));

      const effectiveDensity = isMobile ? Math.min(density, 14) : density;
      particles = Array.from({ length: effectiveDensity }, () => {
        const colorSet = COSMIC_COLORS[Math.floor(Math.random() * COSMIC_COLORS.length)];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (isMobile ? 0.18 : 0.35),
          vy: (Math.random() - 0.5) * (isMobile ? 0.18 : 0.35),
          size: Math.random() * 2.0 + 0.8,
          opacity: Math.random() * 0.6 + 0.25,
          color: colorSet.fill,
          glow: colorSet.glow,
        };
      });
    };

    const draw = () => {
      time += 1;
      const isMobile = logicalWidth < 768;
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      stars.forEach(s => {
        const twinkle = Math.sin(time * s.blinkSpeed + s.blinkPhase);
        const opacity = Math.max(0.1, s.baseOpacity + twinkle * 0.25);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 232, 240, ${opacity})`;
        ctx.fill();
      });

      const maxDist = isMobile ? 100 : 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            if (isMobile) {
              ctx.strokeStyle = `rgba(0, 210, 255, ${alpha})`;
            } else {
              const grad = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
              grad.addColorStop(0, `${particles[i].color} ${alpha})`);
              grad.addColorStop(1, `${particles[j].color} ${alpha})`);
              ctx.strokeStyle = grad;
            }
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > logicalWidth) p.vx *= -1;
        if (p.y < 0 || p.y > logicalHeight) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2.1, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity * 0.25})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color} ${p.opacity})`;
        ctx.fill();
      });

      animationId = requestAnimationFrame(draw);
    };

    const handleResize = () => initScene(false);

    initScene(true);
    draw();
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none ${className}`} />;
};
