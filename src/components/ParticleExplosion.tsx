import { useEffect, useRef } from 'react';
import type { Explosion, Particle as ImportedParticle } from '@/hooks/useParticleExplosion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  shape: 'circle' | 'square' | 'star';
}

interface ParticleExplosionProps {
  explosions?: Explosion[];
  particles?: ImportedParticle[];
}

const ParticleExplosion: React.FC<ParticleExplosionProps> = ({ explosions = [], particles = [] }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Map<string, Particle[]>>(new Map());
  const animationRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match parent
    const updateCanvasSize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        canvas.width = parent.offsetWidth;
        canvas.height = parent.offsetHeight;
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particles, explosionId) => {
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];

          // Update particle
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.3; // Gravity
          p.vx *= 0.98; // Air resistance
          p.life--;
          p.rotation += p.rotationSpeed;

          // Remove dead particles
          if (p.life <= 0) {
            particles.splice(i, 1);
            continue;
          }

          // Draw particle
          const alpha = p.life / p.maxLife;
          ctx.save();
          ctx.globalAlpha = alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
          } else if (p.shape === 'square') {
            ctx.fillStyle = p.color;
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          } else if (p.shape === 'star') {
            ctx.beginPath();
            for (let j = 0; j < 5; j++) {
              const angle = (j * 4 * Math.PI) / 5;
              const radius = j % 2 === 0 ? p.size : p.size / 2;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              if (j === 0) ctx.moveTo(x, y);
              else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fillStyle = p.color;
            ctx.fill();
          }

          ctx.restore();
        }

        // Remove empty particle arrays
        if (particles.length === 0) {
          particlesRef.current.delete(explosionId);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, []);

  useEffect(() => {
    explosions.forEach((explosion) => {
      if (!particlesRef.current.has(explosion.id)) {
        const particles: Particle[] = [];
        const particleCount = 30;
        const shapes: Array<'circle' | 'square' | 'star'> = ['circle', 'square', 'star'];

        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount;
          const velocity = 3 + Math.random() * 5;
          
          particles.push({
            x: explosion.x,
            y: explosion.y,
            vx: Math.cos(angle) * velocity,
            vy: Math.sin(angle) * velocity,
            size: 3 + Math.random() * 5,
            life: 60,
            maxLife: 60,
            color: explosion.color,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.2,
            shape: shapes[Math.floor(Math.random() * shapes.length)],
          });
        }

        particlesRef.current.set(explosion.id, particles);
      }
    });
  }, [explosions]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none z-20"
      style={{ width: '100%', height: '100%' }}
    />
  );
};

export default ParticleExplosion;
