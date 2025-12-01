import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  GraduationCap,
  Clock,
  TrendingUp,
  Star,
  Plus,
  Settings,
  LogOut,
  BarChart3,
  Trophy,
  BookOpen,
  Timer,
} from "lucide-react";
import { Link } from "react-router-dom";

const ParentDashboard = () => {
  const children = [
    {
      name: "Maria Silva",
      age: 8,
      level: 12,
      progress: 75,
      timeToday: "1h 30min",
      badges: 8,
      lastActivity: "Matemática - Nível 3",
    },
    {
      name: "João Silva",
      age: 10,
      level: 18,
      progress: 92,
      timeToday: "2h 15min",
      badges: 15,
      lastActivity: "Português - Nível 5",
    },
  ];

  const weeklyStats = [
    { day: "Seg", time: 90, color: "bg-primary" },
    { day: "Ter", time: 120, color: "bg-secondary" },
    { day: "Qua", time: 75, color: "bg-primary" },
    { day: "Qui", time: 100, color: "bg-secondary" },
    { day: "Sex", time: 110, color: "bg-primary" },
    { day: "Sáb", time: 60, color: "bg-accent" },
    { day: "Dom", time: 45, color: "bg-accent" },
  ];

  const recentActivities = [
    {
      child: "Maria",
      activity: "Completou Matemática Básica",
      time: "30 min atrás",
      icon: Trophy,
      color: "text-accent",
    },
    {
      child: "João",
      activity: "Ganhou badge de Leitura",
      time: "1h atrás",
      icon: Star,
      color: "text-warning",
    },
    {
      child: "Maria",
      activity: "Praticou Português",
      time: "2h atrás",
      icon: BookOpen,
      color: "text-primary",
    },
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-card border-b border-border shadow-soft">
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
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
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
          <h1 className="text-3xl font-bold mb-2">Bem-vindo de volta! 👋</h1>
          <p className="text-muted-foreground">
            Acompanhe o progresso e desenvolvimento das suas crianças
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Tempo Total Hoje
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-2xl font-bold">3h 45min</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Atividades Completas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-accent" />
                <span className="text-2xl font-bold">12</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Badges Ganhos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-warning" />
                <span className="text-2xl font-bold">23</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Progresso Médio
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-secondary" />
                <span className="text-2xl font-bold">84%</span>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Children Cards */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Suas Crianças</h2>
                <Button variant="outline" size="sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Criança
                </Button>
              </div>

              <div className="grid gap-6">
                {children.map((child, index) => (
                  <Card key={index} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <Avatar className="w-16 h-16 border-4 border-primary/20">
                            <AvatarFallback className="bg-gradient-primary text-primary-foreground text-lg font-bold">
                              {child.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle>{child.name}</CardTitle>
                            <CardDescription>{child.age} anos • Nível {child.level}</CardDescription>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Ver Detalhes
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2 text-sm">
                          <span className="text-muted-foreground">Progresso Semanal</span>
                          <span className="font-semibold">{child.progress}%</span>
                        </div>
                        <Progress value={child.progress} className="h-2" />
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-2">
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-1">
                            <Timer className="w-4 h-4" />
                            <span>Hoje</span>
                          </div>
                          <div className="font-semibold">{child.timeToday}</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-1">
                            <Star className="w-4 h-4" />
                            <span>Badges</span>
                          </div>
                          <div className="font-semibold">{child.badges}</div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground mb-1">
                            <BookOpen className="w-4 h-4" />
                            <span>Última</span>
                          </div>
                          <div className="font-semibold text-xs">{child.lastActivity}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Weekly Activity Chart */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Atividade Semanal
                </CardTitle>
                <CardDescription>Tempo total de estudo por dia</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between gap-2 h-48">
                  {weeklyStats.map((stat, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full flex-1 flex items-end">
                        <div
                          className={`w-full ${stat.color} rounded-t-lg transition-all hover:opacity-80`}
                          style={{ height: `${(stat.time / 120) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground">{stat.day}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle>Atividades Recentes</CardTitle>
                <CardDescription>Últimas ações das crianças</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${activity.color}`}>
                        <activity.icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{activity.child}</p>
                        <p className="text-sm text-muted-foreground">{activity.activity}</p>
                        <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Ações Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <Clock className="w-4 h-4 mr-2" />
                  Definir Tempo de Uso
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BarChart3 className="w-4 h-4 mr-2" />
                  Ver Relatório Completo
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="w-4 h-4 mr-2" />
                  Configurações Parentais
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentDashboard;
