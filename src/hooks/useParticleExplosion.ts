import { useCallback, useState } from 'react';

export interface Particle {
  id: string;
  x: number;
  y: number;
  color: string;
  vx: number;
  vy: number;
  life: number;
}

export interface Explosion {
  id: string;
  x: number;
  y: number;
  color: string;
  timestamp: number;
}

export const useParticleExplosion = () => {
  const [explosions, setExplosions] = useState<Explosion[]>([]);
  const [particles, setParticles] = useState<Particle[]>([]);

  const createExplosion = useCallback((x: number, y: number, colorType: string = 'primary') => {
    const colors: Record<string, string> = {
      primary: 'hsl(280, 85%, 65%)',
      success: 'hsl(142, 76%, 36%)',
      warning: 'hsl(47, 96%, 53%)',
      destructive: 'hsl(0, 84%, 60%)',
      accent: 'hsl(198, 93%, 60%)',
    };

    const color = colors[colorType] || colors.primary;

    const explosion: Explosion = {
      id: `explosion-${Date.now()}-${Math.random()}`,
      x,
      y,
      color,
      timestamp: Date.now(),
    };

    // Create particles
    const newParticles: Particle[] = [];
    const particleCount = 20;
    
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = 2 + Math.random() * 3;
      
      newParticles.push({
        id: `particle-${Date.now()}-${i}`,
        x,
        y,
        color,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        life: 1,
      });
    }

    setExplosions(prev => [...prev, explosion]);
    setParticles(prev => [...prev, ...newParticles]);

    // Remove explosion after animation completes
    setTimeout(() => {
      setExplosions(prev => prev.filter(e => e.id !== explosion.id));
      newParticles.forEach(particle => {
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== particle.id));
        }, 1000);
      });
    }, 1000);
  }, []);

  return { explosions, particles, createExplosion };
};
