import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Play, Zap, Trophy, Star } from "lucide-react";
import heroImage from "@/assets/hero-pixel.jpg";
import ParticleBackground from "@/components/ParticleBackground";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-gradient-game">
      {/* Particle background */}
      <ParticleBackground />
      
      {/* Animated pixel grid background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 19px, hsl(var(--primary)) 19px, hsl(var(--primary)) 20px),
                           repeating-linear-gradient(90deg, transparent, transparent 19px, hsl(var(--primary)) 19px, hsl(var(--primary)) 20px)`,
        }} />
      </div>
      
      {/* Floating pixel elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-primary rounded-lg animate-float opacity-60 pixel-corners" />
      <div className="absolute bottom-20 right-10 w-20 h-20 bg-secondary rounded-lg animate-bounce-slow opacity-60 pixel-corners" />
      <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-accent rounded-lg animate-float opacity-60 pixel-corners" style={{ animationDelay: '1s' }} />
      
      {/* Floating icons */}
      <Trophy className="absolute top-32 right-1/4 w-10 h-10 text-warning animate-float opacity-80" />
      <Star className="absolute bottom-32 left-1/3 w-8 h-8 text-accent animate-wiggle opacity-80" />
      <Zap className="absolute top-1/3 right-1/3 w-12 h-12 text-secondary animate-pulse opacity-80" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-gradient-primary text-primary-foreground px-6 py-3 rounded-lg font-pixel text-xs shadow-pixel animate-pulse-glow pixel-corners">
              <Zap className="w-4 h-4" />
              <span>GAME ON!</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-pixel leading-tight">
              <span className="text-primary animate-pulse">LEVEL UP</span>
              <br />
              <span className="text-secondary">YOUR</span>
              <br />
              <span className="text-accent">LEARNING!</span>
            </h1>

            <p className="text-xl text-muted-foreground font-game max-w-2xl mx-auto lg:mx-0">
              🎮 Transforme tempo de tela em XP de conhecimento! 
              Jogos épicos alinhados à BNCC + sistema de recompensas 
              + conquistas desbloqueáveis!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/login">
                <Button variant="hero" size="lg">
                  Press Start!
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="font-game">
                <Play className="w-5 h-5 mr-2" />
                Ver Demo
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-4">
              <div className="text-center px-4 py-3 bg-card rounded-lg shadow-pixel pixel-corners border-2 border-primary">
                <div className="text-3xl font-pixel text-primary mb-1">+15%</div>
                <div className="text-xs font-game text-muted-foreground uppercase">Crescimento</div>
              </div>
              <div className="text-center px-4 py-3 bg-card rounded-lg shadow-pixel pixel-corners border-2 border-secondary">
                <div className="text-3xl font-pixel text-secondary mb-1">BNCC</div>
                <div className="text-xs font-game text-muted-foreground uppercase">Completo</div>
              </div>
              <div className="text-center px-4 py-3 bg-card rounded-lg shadow-pixel pixel-corners border-2 border-accent">
                <div className="text-3xl font-pixel text-accent mb-1">6-12</div>
                <div className="text-xs font-game text-muted-foreground uppercase">Anos</div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-glow border-4 border-primary pixel-corners animate-pulse-glow">
              <img
                src={heroImage}
                alt="Crianças jogando e aprendendo"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Floating pixel badges */}
            <div className="absolute -top-6 -left-6 bg-accent p-4 rounded-xl shadow-pixel border-4 border-accent-foreground animate-bounce pixel-corners">
              <div className="text-4xl">🎮</div>
            </div>

            <div className="absolute -bottom-6 -right-6 bg-secondary p-4 rounded-xl shadow-pixel border-4 border-secondary-foreground animate-bounce pixel-corners" style={{ animationDelay: '0.5s' }}>
              <div className="text-4xl">🏆</div>
            </div>

            <div className="absolute top-1/2 -right-8 bg-primary p-3 rounded-lg shadow-pixel border-4 border-primary-foreground animate-float pixel-corners">
              <div className="text-3xl">⭐</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
