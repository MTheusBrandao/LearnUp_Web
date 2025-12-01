import { Button } from "@/components/ui/button";
import { Check, Zap, Crown, Star } from "lucide-react";
import { Link } from "react-router-dom";
import ParticleExplosion from "@/components/ParticleExplosion";
import { useParticleExplosion } from "@/hooks/useParticleExplosion";

const Pricing = () => {
  const { explosions, createExplosion } = useParticleExplosion();

  const plans = [
    {
      name: "STARTER",
      price: "FREE",
      period: "",
      icon: Star,
      description: "Para começar a jogar!",
      features: [
        "1 player",
        "5 jogos básicos",
        "Relatórios simples",
        "Time control básico",
        "Suporte email",
      ],
      limitations: [
        "Sem todos os jogos",
        "Stats limitados",
      ],
      cta: "Start Free!",
      variant: "outline" as const,
      popular: false,
      borderColor: "border-muted",
      bgGradient: "from-muted to-card",
    },
    {
      name: "PRO",
      price: "R$ 19,90",
      period: "/mês",
      icon: Zap,
      description: "O mais escolhido!",
      features: [
        "3 players",
        "TODOS os jogos",
        "Relatórios completos",
        "Controle parental PRO",
        "Sistema de XP total",
        "Conteúdo BNCC 100%",
        "Suporte prioritário",
        "Badges exclusivos",
      ],
      cta: "Level UP!",
      variant: "hero" as const,
      popular: true,
      borderColor: "border-primary",
      bgGradient: "from-primary/20 to-card",
    },
    {
      name: "ELITE",
      price: "R$ 119,90",
      period: "/ano",
      icon: Crown,
      description: "Economize 50%!",
      badge: "BEST VALUE",
      features: [
        "5 players",
        "TODOS os jogos + DLCs",
        "Analytics avançado",
        "Controle parental ULTRA",
        "Sistema de XP total",
        "Conteúdo BNCC 100%",
        "Suporte VIP 24/7",
        "Early access",
        "Eventos exclusivos",
        "Badges raros",
      ],
      cta: "Go Elite!",
      variant: "accent" as const,
      popular: false,
      borderColor: "border-accent",
      bgGradient: "from-accent/20 to-card",
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-background to-muted relative overflow-hidden">
      <ParticleExplosion explosions={explosions} />
      {/* Background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-secondary rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <div className="inline-block">
            <h2 className="text-5xl lg:text-6xl font-pixel mb-4">
              <span className="text-accent">CHOOSE</span>{" "}
              <span className="text-primary">YOUR</span>{" "}
              <span className="text-secondary">PLAN!</span>
            </h2>
            <div className="h-2 bg-gradient-accent rounded-full animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground font-game max-w-2xl mx-auto">
            Escolha seu plano e embarque nessa aventura educacional! 🎮
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto pt-8">
          {plans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <div
                key={index}
                className={`relative ${
                  plan.popular ? "scale-105 md:scale-110" : ""
                } group`}
              >
                {plan.popular && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-hero text-white px-6 py-3 rounded-lg font-pixel text-xs shadow-pixel animate-pulse pixel-corners z-10 transition-transform group-hover:-translate-y-2">
                    🔥 HOT!
                  </div>
                )}

                {plan.badge && !plan.popular && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground px-6 py-3 rounded-lg font-pixel text-xs shadow-pixel pixel-corners z-10 transition-transform group-hover:-translate-y-2">
                    {plan.badge}
                  </div>
                )}

                <div
                  className={`bg-gradient-to-br ${plan.bgGradient} rounded-2xl p-8 shadow-pixel border-4 ${plan.borderColor} transition-all group-hover:-translate-y-2 group-hover:shadow-glow pixel-corners overflow-visible cursor-pointer`}
                  onClick={(e) => createExplosion(e, index === 0 ? 'hsl(220, 10%, 65%)' : index === 1 ? 'hsl(280, 85%, 65%)' : 'hsl(45, 100%, 60%)')}
                >
                  <div className="text-center mb-6">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-primary rounded-xl flex items-center justify-center shadow-pixel pixel-corners animate-bounce-slow">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-pixel mb-2 uppercase">{plan.name}</h3>
                    <p className="text-muted-foreground text-sm font-game mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-pixel">{plan.price}</span>
                      {plan.period && <span className="text-muted-foreground font-game">{plan.period}</span>}
                    </div>
                  </div>

                  <Link to="/login" className="block mb-6">
                    <Button variant={plan.variant} className="w-full" size="lg">
                      {plan.cta}
                    </Button>
                  </Link>

                  <ul className="space-y-3">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-success rounded flex items-center justify-center flex-shrink-0 mt-0.5 pixel-corners">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-game">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations?.map((limitation, limitIndex) => (
                      <li key={`limit-${limitIndex}`} className="flex items-start gap-3 opacity-40">
                        <div className="w-6 h-6 bg-muted rounded flex items-center justify-center flex-shrink-0 mt-0.5 pixel-corners">
                          <Check className="w-4 h-4" />
                        </div>
                        <span className="text-sm line-through font-game">{limitation}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* B2B Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-primary rounded-2xl p-8 max-w-3xl mx-auto shadow-glow border-4 border-primary pixel-corners relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 animate-pulse">
              <div style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
              }} className="absolute inset-0" />
            </div>
            <h3 className="text-3xl font-pixel text-white mb-4 relative z-10 uppercase">
              Planos B2B
            </h3>
            <p className="text-white/90 font-game mb-6 relative z-10">
              Soluções épicas para escolas! Entre em contato para criar seu pacote customizado 🏫
            </p>
            <Button variant="secondary" size="lg" className="relative z-10">
              Falar com Sales Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
