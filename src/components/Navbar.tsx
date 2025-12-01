import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import NavLink from "@/components/NavLink";
import { Gamepad2, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-card/95 backdrop-blur-sm z-50 border-b-4 border-primary shadow-glow">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-pixel group-hover:scale-110 transition-transform pixel-corners">
              <Gamepad2 className="w-7 h-7 text-primary-foreground animate-pulse" />
            </div>
            <span className="text-3xl font-pixel bg-gradient-primary bg-clip-text text-transparent">
              LearnUp
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/#features" className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase text-sm">
              Recursos
            </NavLink>
            <NavLink to="/#pricing" className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase text-sm">
              Preços
            </NavLink>
            <NavLink to="/#team" className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase text-sm">
              Time
            </NavLink>
            <Link to="/login">
              <Button variant="ghost" className="font-game">Entrar</Button>
            </Link>
            <Link to="/login">
              <Button variant="hero" size="sm">Start!</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t-2 border-primary">
            <div className="flex flex-col gap-4">
              <NavLink
                to="/#features"
                className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase"
                onClick={() => setIsMenuOpen(false)}
              >
                Recursos
              </NavLink>
              <NavLink
                to="/#pricing"
                className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase"
                onClick={() => setIsMenuOpen(false)}
              >
                Preços
              </NavLink>
              <NavLink
                to="/#team"
                className="text-foreground hover:text-primary transition-colors font-game font-bold uppercase"
                onClick={() => setIsMenuOpen(false)}
              >
                Time
              </NavLink>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="ghost" className="w-full">
                  Entrar
                </Button>
              </Link>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                <Button variant="hero" className="w-full" size="sm">
                  Start!
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
