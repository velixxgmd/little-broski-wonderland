export interface ConfettiOptions {
  count?: number;
  originX?: number; // 0-1
  originY?: number; // 0-1
  palette?: string[];
  snowflakes?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  shape: 'circle' | 'ribbon' | 'heart' | 'star' | 'snow';
  alpha: number;
  decay: number;
}

const DEFAULT_PALETTE = [
  '#F8BBD0',
  '#E982B1',
  '#DCCBFF',
  '#B9E4FF',
  '#FFF0B8',
  '#C5F0D8',
  '#FFB5D5',
];

export function triggerConfetti(options: ConfettiOptions = {}): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const {
    count = 46,
    originX = 0.5,
    originY = 0.45,
    palette = DEFAULT_PALETTE,
    snowflakes = false,
  } = options;

  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '9999';
  document.body.appendChild(canvas);

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    canvas.remove();
    return;
  }
  ctx.scale(dpr, dpr);

  const shapes: Particle['shape'][] = snowflakes
    ? ['snow', 'star', 'circle', 'ribbon']
    : ['heart', 'star', 'circle', 'ribbon'];

  const startX = window.innerWidth * originX;
  const startY = window.innerHeight * originY;

  const particles: Particle[] = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.6 + Math.random() * 6.5;
    return {
      x: startX + (Math.random() - 0.5) * 40,
      y: startY + (Math.random() - 0.5) * 30,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 3.2,
      size: 6 + Math.random() * 7,
      color: palette[Math.floor(Math.random() * palette.length)],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.22,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      alpha: 1,
      decay: 0.011 + Math.random() * 0.008,
    };
  });

  let rafId = 0;

  const drawHeart = (size: number) => {
    const s = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.4);
    ctx.bezierCurveTo(-s, -s * 0.5, -s * 1.6, s * 0.6, 0, s * 1.6);
    ctx.bezierCurveTo(s * 1.6, s * 0.6, s, -s * 0.5, 0, s * 0.4);
    ctx.fill();
  };

  const drawStar = (size: number) => {
    const spikes = 5;
    const outer = size * 0.65;
    const inner = size * 0.3;
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i += 1) {
      const r = i % 2 === 0 ? outer : inner;
      const a = (i * Math.PI) / spikes - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
  };

  const drawSnow = (size: number) => {
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    const r = size * 0.55;
    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(-Math.cos(a) * r, -Math.sin(a) * r);
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.stroke();
    }
  };

  const animate = () => {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    let alive = 0;

    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.vx *= 0.99;
      p.rotation += p.rotationSpeed;
      p.alpha -= p.decay;

      if (p.alpha <= 0) continue;
      alive += 1;

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'ribbon') {
        ctx.fillRect(-p.size * 0.5, -p.size * 0.25, p.size, p.size * 0.5);
      } else if (p.shape === 'heart') {
        drawHeart(p.size);
      } else if (p.shape === 'star') {
        drawStar(p.size);
      } else {
        drawSnow(p.size);
      }

      ctx.restore();
    }

    if (alive > 0) {
      rafId = window.requestAnimationFrame(animate);
    } else {
      window.cancelAnimationFrame(rafId);
      canvas.remove();
    }
  };

  rafId = window.requestAnimationFrame(animate);
}
