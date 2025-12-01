import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  GraduationCap,
  Star,
  Trophy,
  Zap,
  Crown,
  Sparkles,
  LogOut,
  Play,
  Lock,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const ChildDashboard = () => {
  const navigate = useNavigate();
  
  const games = [
    {
      title: "Aventura da Matemática",
      description: "Resolva problemas e desbloqueie novos mundos!",
      progress: 65,
      stars: 3,
      icon: "🔢",
      color: "from-primary to-primary-glow",
      locked: false,
    },
    {
      title: "Exploradores da Língua",
      description: "Descubra palavras mágicas e histórias incríveis!",
      progress: 80,
      stars: 5,
      icon: "📚",
      color: "from-secondary to-info",
      locked: false,
    },
    {
      title: "Laboratório de Ciências",
      description: "Experimentos divertidos e descobertas científicas!",
      progress: 45,
      stars: 2,
      icon: "🔬",
      color: "from-accent to-warning",
      locked: false,
    },
    {
      title: "Mundo da História",
      description: "Viaje no tempo e conheça civilizações antigas!",
      progress: 0,
      stars: 0,
      icon: "🏛️",
      color: "from-muted to-muted-foreground",
      locked: true,
    },
  ];

  const badges = [
    { name: "Leitor Bronze", icon: "📖", earned: true },
    { name: "Mestre da Matemática", icon: "🧮", earned: true },
    { name: "Cientista Jr.", icon: "🔬", earned: true },
    { name: "Explorador", icon: "🗺️", earned: false },
    { name: "Gênio", icon: "🧠", earned: false },
    { name: "Campeão", icon: "🏆", earned: false },
  ];

  const dailyMissions = [
    { task: "Complete 3 níveis de matemática", completed: true, xp: 50 },
    { task: "Leia por 20 minutos", completed: true, xp: 30 },
    { task: "Responda 10 perguntas de ciências", completed: false, xp: 40 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border shadow-soft">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                LearnUp
              </span>
            </Link>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-gradient-accent px-4 py-2 rounded-full">
                <Zap className="w-5 h-5 text-accent-foreground" />
                <span className="font-bold text-accent-foreground">2,450 XP</span>
              </div>
              <Link to="/login">
                <Button variant="ghost" size="icon">
                  <LogOut className="w-5 h-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="w-20 h-20 border-4 border-primary shadow-glow">
              <AvatarFallback className="bg-gradient-primary text-primary-foreground text-2xl font-bold">
                MS
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold flex items-center gap-2">
                Olá, Maria! 
                <Crown className="w-8 h-8 text-warning animate-bounce" />
              </h1>
              <p className="text-muted-foreground">Nível 12 • Continue sua jornada de aprendizado!</p>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-soft border border-border">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Progresso do Nível</span>
              <span className="text-sm font-bold">75%</span>
            </div>
            <Progress value={75} className="h-3 mb-2" />
            <p className="text-xs text-muted-foreground">
              Faltam 250 XP para o próximo nível!
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Games */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Missions */}
            <Card className="bg-gradient-accent text-accent-foreground border-0 shadow-glow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Missões Diárias
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dailyMissions.map((mission, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between p-3 rounded-lg ${
                      mission.completed ? "bg-success/20" : "bg-card/20"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          mission.completed
                            ? "bg-success border-success"
                            : "border-accent-foreground/30"
                        }`}
                      >
                        {mission.completed && <span className="text-sm">✓</span>}
                      </div>
                      <span className={mission.completed ? "line-through opacity-60" : ""}>
                        {mission.task}
                      </span>
                    </div>
                    <Badge variant="secondary" className="bg-card/40">
                      +{mission.xp} XP
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Games Grid */}
            <div>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Play className="w-6 h-6 text-primary" />
                Seus Jogos
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {games.map((game, index) => (
                  <Card
                    key={index}
                    className={`hover:shadow-glow transition-all hover:-translate-y-1 ${
                      game.locked ? "opacity-60" : ""
                    }`}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <div className={`text-5xl w-16 h-16 rounded-2xl bg-gradient-to-br ${game.color} flex items-center justify-center shadow-md`}>
                          {game.locked ? <Lock className="w-8 h-8 text-white" /> : game.icon}
                        </div>
                        {!game.locked && (
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < game.stars
                                    ? "fill-warning text-warning"
                                    : "text-muted"
                                }`}
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <CardTitle className="text-lg">{game.title}</CardTitle>
                      <CardDescription>{game.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      {!game.locked ? (
                        <>
                          <div className="mb-3">
                            <div className="flex items-center justify-between mb-1 text-xs">
                              <span className="text-muted-foreground">Progresso</span>
                              <span className="font-semibold">{game.progress}%</span>
                            </div>
                            <Progress value={game.progress} className="h-2" />
                          </div>
                          <Button 
                            variant="default" 
                            className="w-full"
                            onClick={() => {
                              if (game.title === "Aventura da Matemática") {
                                navigate("/math-adventure");
                              } else if (game.title === "Exploradores da Língua") {
                                navigate("/language-explorers");
                              } else if (game.title === "Laboratório de Ciências") {
                                navigate("/science-lab");
                              }
                            }}
                          >
                            Jogar Agora!
                          </Button>
                        </>
                      ) : (
                        <Button variant="outline" className="w-full" disabled>
                          <Lock className="w-4 h-4 mr-2" />
                          Bloqueado
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Stats & Badges */}
          <div className="space-y-6">
            {/* Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  Suas Conquistas
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-gradient-primary rounded-xl text-primary-foreground">
                  <div className="text-4xl font-bold mb-1">8</div>
                  <div className="text-sm">Badges Ganhos</div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-secondary">23</div>
                    <div className="text-xs text-muted-foreground">Níveis Completos</div>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <div className="text-2xl font-bold text-accent">15</div>
                    <div className="text-xs text-muted-foreground">Dias Seguidos</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Badges */}
            <Card>
              <CardHeader>
                <CardTitle>Coleção de Badges</CardTitle>
                <CardDescription>Continue jogando para desbloquear mais!</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {badges.map((badge, index) => (
                    <div
                      key={index}
                      className={`text-center p-3 rounded-lg border-2 transition-all ${
                        badge.earned
                          ? "border-primary bg-primary/10 hover:scale-105"
                          : "border-muted bg-muted/20 opacity-50 grayscale"
                      }`}
                    >
                      <div className="text-3xl mb-1">{badge.icon}</div>
                      <div className="text-xs font-medium">{badge.name}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Time Remaining */}
            <Card className="bg-warning/10 border-warning">
              <CardContent className="pt-6">
                <div className="text-center">
                  <div className="text-5xl mb-2">⏰</div>
                  <div className="text-2xl font-bold text-warning mb-1">30 minutos</div>
                  <div className="text-sm text-muted-foreground">
                    restantes para hoje
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChildDashboard;
