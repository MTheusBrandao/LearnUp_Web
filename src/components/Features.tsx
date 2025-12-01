import { Shield, Trophy, BarChart3, Clock, BookOpen, Users, Gamepad2, Zap, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import parentFeature from "@/assets/parent-pixel.png";
import childFeature from "@/assets/child-pixel.png";
import reportsFeature from "@/assets/reports-pixel.png";
import ParticleExplosion from "@/components/ParticleExplosion";
import { useParticleExplosion } from "@/hooks/useParticleExplosion";

const Features = () => {
  const { explosions, createExplosion } = useParticleExplosion();

  const features = [
    {
      icon: Shield,
      title: "Controle Parental PRO",
      description: "Manage time + relatórios epic + proteção total!",
      image: parentFeature,
      color: "text-primary",
      borderColor: "border-primary",
    },
    {
      icon: Trophy,
      title: "Sistema de Recompensas",
      description: "Badges, XP, níveis e conquistas desbloqueáveis!",
      image: childFeature,
      color: "text-accent",
      borderColor: "border-accent",
    },
    {
      icon: BarChart3,
      title: "Dashboard Analytics",
      description: "Stats em tempo real + gráficos + ranking!",
      image: reportsFeature,
      color: "text-secondary",
      borderColor: "border-secondary",
    },
  ];

  const additionalFeatures = [
    {
      icon: BookOpen,
      title: "100% BNCC",
      description: "Conteúdo oficial e certificado",
      color: "bg-primary",
    },
    {
      icon: Clock,
      title: "Time Control",
      description: "Limites inteligentes de gameplay",
      color: "bg-secondary",
    },
    {
      icon: Users,
      title: "Multi-Player",
      description: "Até 5 perfis por família",
      color: "bg-accent",
    },
    {
      icon: Gamepad2,
      title: "50+ Games",
      description: "Biblioteca sempre crescendo",
      color: "bg-primary",
    },
    {
      icon: Zap,
      title: "Power-Ups",
      description: "Boost de aprendizado diário",
      color: "bg-warning",
    },
    {
      icon: Star,
      title: "Achievements",
      description: "Sistema de conquistas épico",
      color: "bg-success",
    },
  ];

  return (
    <section id="features" className="py-20 bg-background relative overflow-hidden">
      <ParticleExplosion explosions={explosions} />
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 39px, hsl(var(--primary)) 39px, hsl(var(--primary)) 40px),
                           repeating-linear-gradient(90deg, transparent, transparent 39px, hsl(var(--primary)) 39px, hsl(var(--primary)) 40px)`,
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block">
            <h2 className="text-5xl lg:text-6xl font-pixel mb-4">
              <span className="text-primary">SUPER</span>{" "}
              <span className="text-secondary">POWERS!</span>
            </h2>
            <div className="h-2 bg-gradient-primary rounded-full animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground font-game max-w-2xl mx-auto">
            Recursos poderosos para transformar aprendizado em diversão épica! 🚀
          </p>
        </div>

        {/* Main Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`bg-card rounded-2xl p-8 shadow-pixel hover:shadow-glow transition-all hover:-translate-y-2 border-4 ${feature.borderColor} group pixel-corners relative overflow-hidden cursor-pointer`}
              onClick={(e) => createExplosion(e, `hsl(${index === 0 ? '280, 85%, 65%' : index === 1 ? '45, 100%, 60%' : '180, 85%, 55%'})`)}
            >
              {/* Glowing effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-40 h-40 object-contain group-hover:scale-110 transition-transform animate-float"
                    />
                    <div className={`absolute -top-2 -right-2 w-8 h-8 ${feature.color} rounded-full animate-pulse flex items-center justify-center`}>
                      <feature.icon className="w-5 h-5" />
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-pixel mb-3 text-center uppercase">{feature.title}</h3>
                <p className="text-muted-foreground text-center font-game">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4">
          {additionalFeatures.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 shadow-pixel hover:shadow-glow transition-all hover:-translate-y-1 border-2 border-primary group pixel-corners text-center cursor-pointer"
              onClick={(e) => createExplosion(e, 'hsl(280, 85%, 65%)')}
            >
              <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:animate-bounce pixel-corners`}>
                <feature.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-pixel text-xs mb-2 uppercase">{feature.title}</h4>
              <p className="text-xs text-muted-foreground font-game">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-gradient-hero rounded-2xl p-8 text-center shadow-glow border-4 border-primary pixel-corners relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 animate-pulse" style={{
              backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
            }} />
          </div>
          <h3 className="text-3xl font-pixel text-white mb-4 relative z-10 uppercase">
            Ready Player One?
          </h3>
          <p className="text-white/90 font-game mb-6 relative z-10">
            Comece sua jornada épica de aprendizado AGORA! 🎮✨
          </p>
          <Link to="/login">
            <Button variant="accent" size="lg" className="relative z-10">
              COMEÇAR GRÁTIS!
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Features;
