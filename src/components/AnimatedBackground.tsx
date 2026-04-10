import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

const AnimatedBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];
    const maxParticles = 80;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const heatColors = [
      "rgba(220, 38, 38,", // red
      "rgba(249, 115, 22,", // orange
      "rgba(234, 179, 8,",  // yellow
      "rgba(34, 197, 94,",  // green
      "rgba(56, 189, 248,", // blue
    ];

    const createParticle = (): Particle => {
      const color = heatColors[Math.floor(Math.random() * heatColors.length)];
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.3 - 0.15,
        radius: Math.random() * 80 + 30,
        color,
        alpha: 0,
        life: 0,
        maxLife: Math.random() * 400 + 200,
      };
    };

    for (let i = 0; i < maxParticles; i++) {
      const p = createParticle();
      p.life = Math.random() * p.maxLife;
      particles.push(p);
    }

    let time = 0;

    const draw = () => {
      time += 0.005;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Animated gradient background
      const grd = ctx.createLinearGradient(
        0,
        0,
        canvas.width * (0.5 + 0.5 * Math.sin(time)),
        canvas.height
      );
      grd.addColorStop(0, "hsl(0, 0%, 97%)");
      grd.addColorStop(0.5, `hsl(${30 + 15 * Math.sin(time * 0.7)}, 15%, 95%)`);
      grd.addColorStop(1, `hsl(${150 + 20 * Math.sin(time * 0.5)}, 12%, 94%)`);
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Flowing wave lines
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(${w < 2 ? "220, 80, 50" : "34, 160, 90"}, ${0.04 + w * 0.01})`;
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= canvas.width; x += 4) {
          const y =
            canvas.height * (0.25 + w * 0.18) +
            Math.sin(x * 0.003 + time * (1 + w * 0.3)) * 40 +
            Math.cos(x * 0.007 + time * 0.5) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Particles
      particles.forEach((p) => {
        p.life++;
        p.x += p.vx;
        p.y += p.vy;

        const progress = p.life / p.maxLife;
        p.alpha = progress < 0.2
          ? progress / 0.2
          : progress > 0.8
          ? (1 - progress) / 0.2
          : 1;
        p.alpha *= 0.08;

        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        gradient.addColorStop(0, `${p.color} ${p.alpha})`);
        gradient.addColorStop(1, `${p.color} 0)`);
        ctx.fillStyle = gradient;
        ctx.fillRect(p.x - p.radius, p.y - p.radius, p.radius * 2, p.radius * 2);

        if (p.life >= p.maxLife) {
          Object.assign(p, createParticle());
        }
      });

      // Animated grid overlay
      ctx.strokeStyle = "rgba(0,0,0,0.02)";
      ctx.lineWidth = 0.5;
      const gridSize = 60;
      const offsetX = (time * 10) % gridSize;
      const offsetY = (time * 5) % gridSize;
      for (let x = -gridSize + offsetX; x < canvas.width + gridSize; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = -gridSize + offsetY; y < canvas.height + gridSize; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10"
      style={{ pointerEvents: "none" }}
    />
  );
};

export default AnimatedBackground;
