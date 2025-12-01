import { Gamepad2, Mail, MapPin, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-card border-t-4 border-primary mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-pixel pixel-corners">
                <Gamepad2 className="w-7 h-7 text-primary-foreground" />
              </div>
              <span className="text-3xl font-pixel bg-gradient-primary bg-clip-text text-transparent">
                LearnUp
              </span>
            </div>
            <p className="text-muted-foreground text-sm font-game">
              Transformando tempo de tela em aprendizado épico desde 2024! 🎮✨
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="font-pixel mb-4 text-foreground uppercase text-sm">Navegação</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/#features" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Recursos
                </Link>
              </li>
              <li>
                <Link to="/#pricing" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Preços
                </Link>
              </li>
              <li>
                <Link to="/#team" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Time
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Entrar
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-pixel mb-4 text-foreground uppercase text-sm">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-muted-foreground hover:text-primary transition-colors font-game">
                  → LGPD
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-pixel mb-4 text-foreground uppercase text-sm">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-muted-foreground font-game">
                <Mail className="w-4 h-4 text-primary" />
                <span>contato@learnup.com.br</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground font-game">
                <MapPin className="w-4 h-4 text-primary" />
                <span>São Paulo, Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-2 border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground font-game flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-destructive animate-pulse" fill="currentColor" /> 
            by LearnUp Team • {new Date().getFullYear()} • All Rights Reserved
          </p>
          <p className="text-xs text-muted-foreground/60 font-pixel mt-2">
            LEVEL UP YOUR LEARNING! 🎮
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
