import { Gamepad2, Code, GraduationCap, TrendingUp, Sparkles, Users } from "lucide-react";
import ParticleExplosion from "@/components/ParticleExplosion";
import { useParticleExplosion } from "@/hooks/useParticleExplosion";

const Team = () => {
  const { explosions, createExplosion } = useParticleExplosion();

  const teamMembers = [
    {
      name: "Matheus Brandão",
      role: "CEO",
      description: "Leader & Visionary",
      color: "from-primary to-primary-glow",
      icon: Sparkles,
    },
    {
      name: "Jeann Felipe",
      role: "CTO",
      description: "Tech Wizard",
      color: "from-secondary to-info",
      icon: Code,
    },
    {
      name: "Lucas Guerra",
      role: "EDU",
      description: "Learning Master",
      color: "from-accent to-warning",
      icon: GraduationCap,
    },
    {
      name: "Gustavo Brandão",
      role: "DEV",
      description: "Growth Hacker",
      color: "from-primary to-secondary",
      icon: Gamepad2,
    },
    {
      name: "João G. Neirelli",
      role: "DEV",
      description: "Code Ninja",
      color: "from-info to-primary",
      icon: Gamepad2,
    },
    {
      name: "Lucas Fortuna",
      role: "CMO",
      description: "Content Creator",
      color: "from-warning to-accent",
      icon: TrendingUp,
    },
  ];

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-muted to-background relative overflow-hidden">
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
              <span className="text-primary">DREAM</span>{" "}
              <span className="text-secondary">TEAM!</span>
            </h2>
            <div className="h-2 bg-gradient-primary rounded-full animate-pulse" />
          </div>
          <p className="text-xl text-muted-foreground font-game max-w-2xl mx-auto">
            Squad multidisciplinar unindo tech, educação e negócios! 🚀
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => {
            const IconComponent = member.icon;
            return (
              <div
                key={index}
                className="bg-card rounded-2xl p-8 shadow-pixel hover:shadow-glow transition-all hover:-translate-y-2 border-4 border-primary group pixel-corners relative overflow-hidden cursor-pointer"
                onClick={(e) => createExplosion(e, 'hsl(280, 85%, 65%)')}
              >
                {/* Glowing effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  {/* Avatar with gradient background */}
                  <div className="mb-6 flex justify-center">
                    <div className={`w-24 h-24 rounded-xl bg-gradient-to-br ${member.color} flex flex-col items-center justify-center shadow-pixel group-hover:shadow-glow transition-all pixel-corners group-hover:animate-bounce-slow`}>
                      <IconComponent className="w-10 h-10 text-white mb-1" />
                      <span className="text-2xl font-pixel text-white">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>

                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-pixel uppercase">{member.name}</h3>
                    <div className="inline-block bg-primary/20 text-primary px-4 py-1 rounded-lg font-pixel text-xs pixel-corners">
                      {member.role}
                    </div>
                    <p className="text-muted-foreground font-game pt-2">
                      {member.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Join Team CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-hero rounded-2xl p-8 max-w-3xl mx-auto shadow-glow border-4 border-primary pixel-corners relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 animate-pulse">
              <div style={{
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)`,
              }} className="absolute inset-0" />
            </div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4 pixel-corners">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-pixel text-white mb-4 uppercase">
                Join our Guild!
              </h3>
              <p className="text-white/90 font-game mb-6">
                Procurando talentos apaixonados por educação e tech! 
                Venha fazer parte da revolução educacional! 🎮✨
              </p>
              <a href="mailto:rh@learnup.com.br" className="inline-block">
                <button className="bg-accent text-accent-foreground px-8 py-4 rounded-lg font-pixel text-sm transition-all shadow-pixel hover:translate-x-1 hover:translate-y-1 hover:shadow-glow pixel-corners uppercase">
                  Ver Vagas
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
