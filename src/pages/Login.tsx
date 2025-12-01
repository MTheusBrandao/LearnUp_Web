import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Gamepad2, ArrowLeft, Zap, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const Login = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);

  const handleParentLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      toast.success("🎮 Login realizado! Welcome back!");
      navigate("/dashboard/parent");
    }, 1000);
  };

  const handleChildLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => {
      setIsLoading(false);
      toast.success("🎉 Bem-vindo de volta, jogador!");
      navigate("/dashboard/child");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-game px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 19px, hsl(var(--primary)) 19px, hsl(var(--primary)) 20px),
                           repeating-linear-gradient(90deg, transparent, transparent 19px, hsl(var(--primary)) 19px, hsl(var(--primary)) 20px)`,
        }} />
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-primary rounded-lg animate-float opacity-40 pixel-corners" />
      <div className="absolute bottom-20 right-10 w-20 h-20 bg-accent rounded-lg animate-bounce-slow opacity-40 pixel-corners" />
      <div className="absolute top-1/2 right-1/4 w-12 h-12 bg-secondary rounded-lg animate-float opacity-40 pixel-corners" style={{ animationDelay: '1s' }} />

      <div className="w-full max-w-md relative z-10">
        {/* Back Button */}
        <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8 font-game">
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar</span>
        </Link>

        {/* Card */}
        <div className="bg-card rounded-2xl shadow-glow p-8 border-4 border-primary pixel-corners relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-hero" />

          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-20 h-20 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-pixel mb-4 pixel-corners animate-pulse-glow">
              <Gamepad2 className="w-12 h-12 text-primary-foreground" />
            </div>
            <h1 className="text-4xl font-pixel bg-gradient-primary bg-clip-text text-transparent mb-2">
              LearnUp
            </h1>
            <p className="text-muted-foreground text-sm font-game">
              🎮 Press Start to Continue!
            </p>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="parent" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 bg-muted border-2 border-primary/20 p-1">
              <TabsTrigger 
                value="parent" 
                className="font-pixel text-xs data-[state=active]:bg-primary data-[state=active]:text-primary-foreground pixel-corners"
              >
                <Shield className="w-4 h-4 mr-1" />
                Pais
              </TabsTrigger>
              <TabsTrigger 
                value="child"
                className="font-pixel text-xs data-[state=active]:bg-accent data-[state=active]:text-accent-foreground pixel-corners"
              >
                <Zap className="w-4 h-4 mr-1" />
                Kids
              </TabsTrigger>
            </TabsList>

            {/* Parent Login */}
            <TabsContent value="parent">
              <form onSubmit={handleParentLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="parent-email" className="font-game font-semibold">Email</Label>
                  <Input
                    id="parent-email"
                    type="email"
                    placeholder="seu@email.com"
                    required
                    className="border-2 border-primary/30 focus:border-primary font-game"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="parent-password" className="font-game font-semibold">Senha</Label>
                  <Input
                    id="parent-password"
                    type="password"
                    placeholder="••••••••"
                    required
                    className="border-2 border-primary/30 focus:border-primary font-game"
                  />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 cursor-pointer font-game">
                    <input type="checkbox" className="rounded" />
                    <span className="text-muted-foreground">Lembrar-me</span>
                  </label>
                  <a href="#" className="text-primary hover:underline font-game font-semibold">
                    Esqueceu?
                  </a>
                </div>
                <Button type="submit" variant="default" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Loading..." : "Entrar!"}
                </Button>
                <p className="text-center text-sm text-muted-foreground font-game">
                  Não tem conta?{" "}
                  <a href="#" className="text-primary hover:underline font-semibold">
                    Criar agora!
                  </a>
                </p>
              </form>
            </TabsContent>

            {/* Child Login */}
            <TabsContent value="child">
              <form onSubmit={handleChildLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="child-username" className="font-game font-semibold">Nome de Usuário</Label>
                  <Input
                    id="child-username"
                    type="text"
                    placeholder="meunome"
                    required
                    className="border-2 border-accent/30 focus:border-accent font-game"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="child-pin" className="font-game font-semibold">PIN (4 dígitos)</Label>
                  <Input
                    id="child-pin"
                    type="password"
                    placeholder="••••"
                    maxLength={4}
                    pattern="[0-9]{4}"
                    required
                    className="border-2 border-accent/30 focus:border-accent font-game text-center text-2xl tracking-widest"
                  />
                </div>
                <Button type="submit" variant="accent" className="w-full" size="lg" disabled={isLoading}>
                  {isLoading ? "Loading..." : "Let's Play! 🎮"}
                </Button>
                <p className="text-center text-sm text-muted-foreground font-game">
                  Esqueceu o PIN? Peça ajuda aos seus pais! 👨‍👩‍👧‍👦
                </p>
              </form>
            </TabsContent>
          </Tabs>
        </div>

        {/* Security Note */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center gap-2 text-xs text-muted-foreground font-game bg-card/50 px-4 py-2 rounded-lg border-2 border-primary/20 pixel-corners">
            <Shield className="w-4 h-4 text-primary" />
            <span>Seus dados estão seguros! 🔒 LGPD Compliant</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
