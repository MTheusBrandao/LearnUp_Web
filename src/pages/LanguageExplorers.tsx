import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Star,
  Heart,
  Trophy,
  Zap,
  Volume2,
  VolumeX,
  Home,
  RefreshCw,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useParticleExplosion } from "@/hooks/useParticleExplosion";
import ParticleExplosion from "@/components/ParticleExplosion";

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: string;
  difficulty: "easy" | "medium" | "hard";
  type: "spelling" | "grammar" | "vocabulary" | "synonym" | "antonym";
  explanation?: string;
}

const LanguageExplorers = () => {
  const navigate = useNavigate();
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [combo, setCombo] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(45);
  const [timerActive, setTimerActive] = useState(true);
  const [totalXP, setTotalXP] = useState(0);
  
  const { particles, createExplosion } = useParticleExplosion();

  // Banco de questões por nível
  const generateQuestions = (currentLevel: number = level): Question[] => {
    const questionsBank = {
      1: [ // Nível 1: Ortografia Básica
        {
          id: 1,
          question: "Qual é a forma correta?",
          options: ["Casa", "Caza", "Kasa", "Cassa"],
          correct: "Casa",
          type: "spelling" as const,
          difficulty: "easy" as const,
          explanation: "Casa é escrito com 'S' e um único 'S'."
        },
        {
          id: 2,
          question: "Complete: O gato está em___ da árvore.",
          options: ["cima", "sima", "cyma", "ssima"],
          correct: "cima",
          type: "spelling" as const,
          difficulty: "easy" as const,
          explanation: "'Em cima' é escrito com 'C'."
        },
        {
          id: 3,
          question: "Qual palavra está escrita corretamente?",
          options: ["Flor", "Fror", "Flôr", "Flór"],
          correct: "Flor",
          type: "spelling" as const,
          difficulty: "easy" as const,
        },
        {
          id: 4,
          question: "Como se escreve o animal que late?",
          options: ["Cachorro", "Xachorro", "Cachoro", "Caxorro"],
          correct: "Cachorro",
          type: "spelling" as const,
          difficulty: "easy" as const,
        },
        {
          id: 5,
          question: "Qual é a escrita correta?",
          options: ["Escola", "Escóla", "Iscola", "Excola"],
          correct: "Escola",
          type: "spelling" as const,
          difficulty: "easy" as const,
        },
      ],
      2: [ // Nível 2: Sinônimos e Antônimos
        {
          id: 1,
          question: "Qual é o sinônimo de FELIZ?",
          options: ["Alegre", "Triste", "Bravo", "Cansado"],
          correct: "Alegre",
          type: "synonym" as const,
          difficulty: "easy" as const,
          explanation: "Feliz e alegre têm significados parecidos!"
        },
        {
          id: 2,
          question: "Qual é o antônimo (contrário) de GRANDE?",
          options: ["Pequeno", "Enorme", "Alto", "Largo"],
          correct: "Pequeno",
          type: "antonym" as const,
          difficulty: "easy" as const,
        },
        {
          id: 3,
          question: "Sinônimo de BONITO:",
          options: ["Belo", "Feio", "Sujo", "Velho"],
          correct: "Belo",
          type: "synonym" as const,
          difficulty: "easy" as const,
        },
        {
          id: 4,
          question: "Antônimo de CLARO:",
          options: ["Escuro", "Brilhante", "Limpo", "Branco"],
          correct: "Escuro",
          type: "antonym" as const,
          difficulty: "easy" as const,
        },
        {
          id: 5,
          question: "Sinônimo de RÁPIDO:",
          options: ["Veloz", "Lento", "Devagar", "Parado"],
          correct: "Veloz",
          type: "synonym" as const,
          difficulty: "medium" as const,
        },
      ],
      3: [ // Nível 3: Gramática
        {
          id: 1,
          question: "Qual é o plural de 'ANIMAL'?",
          options: ["Animais", "Animales", "Animals", "Animaes"],
          correct: "Animais",
          type: "grammar" as const,
          difficulty: "medium" as const,
        },
        {
          id: 2,
          question: "Complete: 'Eu ___ ao parque ontem.'",
          options: ["fui", "foi", "vou", "ir"],
          correct: "fui",
          type: "grammar" as const,
          difficulty: "medium" as const,
          explanation: "Usamos 'fui' para ações no passado (ontem)."
        },
        {
          id: 3,
          question: "Qual é o feminino de 'REI'?",
          options: ["Rainha", "Reia", "Reis", "Ré"],
          correct: "Rainha",
          type: "grammar" as const,
          difficulty: "medium" as const,
        },
        {
          id: 4,
          question: "Qual frase está correta?",
          options: ["O menino comeu a maçã", "O menino comeu o maçã", "A menino comeu a maçã", "O menino comeu à maçã"],
          correct: "O menino comeu a maçã",
          type: "grammar" as const,
          difficulty: "medium" as const,
        },
        {
          id: 5,
          question: "Qual é o plural de 'PÃO'?",
          options: ["Pães", "Pãos", "Pans", "Paes"],
          correct: "Pães",
          type: "grammar" as const,
          difficulty: "medium" as const,
        },
      ],
      4: [ // Nível 4: Vocabulário Avançado
        {
          id: 1,
          question: "O que significa 'ELOQUENTE'?",
          options: ["Que fala bem", "Silencioso", "Tímido", "Irritado"],
          correct: "Que fala bem",
          type: "vocabulary" as const,
          difficulty: "hard" as const,
        },
        {
          id: 2,
          question: "Sinônimo de 'PERSPICAZ':",
          options: ["Inteligente", "Burro", "Lento", "Preguiçoso"],
          correct: "Inteligente",
          type: "synonym" as const,
          difficulty: "hard" as const,
        },
        {
          id: 3,
          question: "O que é um 'DILEMA'?",
          options: ["Uma decisão difícil", "Uma festa", "Um animal", "Uma planta"],
          correct: "Uma decisão difícil",
          type: "vocabulary" as const,
          difficulty: "hard" as const,
        },
        {
          id: 4,
          question: "Complete: 'Ele é muito ___', significa generoso.",
          options: ["altruísta", "egoísta", "tímido", "bravo"],
          correct: "altruísta",
          type: "vocabulary" as const,
          difficulty: "hard" as const,
        },
        {
          id: 5,
          question: "Antônimo de 'EFÊMERO':",
          options: ["Duradouro", "Passageiro", "Rápido", "Breve"],
          correct: "Duradouro",
          type: "antonym" as const,
          difficulty: "hard" as const,
        },
      ],
    };

    // Se o nível for maior que 4, repete o nível 4 com palavras mais difíceis
    const selectedLevel = currentLevel <= 4 ? currentLevel : 4;
    return questionsBank[selectedLevel as keyof typeof questionsBank] || questionsBank[1];
  };

  const [questions, setQuestions] = useState<Question[]>(generateQuestions());

  const playSound = useCallback((type: "correct" | "wrong" | "win" | "lose") => {
    if (!soundEnabled) return;
    
    try {
      const frequencies = {
        correct: [523, 659, 784],
        wrong: [392, 330, 262],
        win: [523, 659, 784, 1047],
        lose: [392, 330, 262, 196],
      };

      const AudioContextClass = window.AudioContext || (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextClass) return;
      
      const audioContext = new AudioContextClass();
      frequencies[type].forEach((freq, i) => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = freq;
        oscillator.type = "sine";
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime + i * 0.1);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + i * 0.1 + 0.2);
        
        oscillator.start(audioContext.currentTime + i * 0.1);
        oscillator.stop(audioContext.currentTime + i * 0.1 + 0.2);
      });
    } catch (error) {
      console.error('Error playing sound:', error);
    }
  }, [soundEnabled]);

  const handleWrongAnswer = useCallback(() => {
    setCombo(0);
    const newLives = lives - 1;
    setLives(newLives);
    
    playSound("wrong");

    if (newLives <= 0) {
      setGameOver(true);
      playSound("lose");
    } else {
      setTimeout(() => {
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowFeedback(false);
        setTimeLeft(45);
        setTimerActive(true);
      }, 2500);
    }
  }, [lives, playSound]);

  // Timer
  useEffect(() => {
    if (timerActive && timeLeft > 0 && !showFeedback && !gameOver && !gameWon) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showFeedback) {
      handleWrongAnswer();
    }
  }, [timeLeft, timerActive, showFeedback, gameOver, gameWon, handleWrongAnswer]);

  const handleAnswer = (answer: string) => {
    if (showFeedback) return;

    setSelectedAnswer(answer);
    setTimerActive(false);
    
    const correct = answer === questions[currentQuestion].correct;
    setIsCorrect(correct);
    setShowFeedback(true);

    if (correct) {
      handleCorrectAnswer();
    } else {
      handleWrongAnswer();
    }
  };

  const handleCorrectAnswer = () => {
    const newCombo = combo + 1;
    setCombo(newCombo);
    
    const basePoints = 150;
    const comboBonus = newCombo * 75;
    const timeBonus = Math.floor(timeLeft * 3);
    const earnedXP = basePoints + comboBonus + timeBonus;
    
    setScore(score + earnedXP);
    setTotalXP(totalXP + earnedXP);
    
    playSound("correct");
    createExplosion(window.innerWidth / 2, window.innerHeight / 2, "success");

    setTimeout(() => {
      if (currentQuestion + 1 >= questions.length) {
        setGameWon(true);
        playSound("win");
        createExplosion(window.innerWidth / 2, window.innerHeight / 2, "warning");
      } else {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowFeedback(false);
        setTimeLeft(45);
        setTimerActive(true);
      }
    }, 2500);
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setLives(3);
    setCombo(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setGameOver(false);
    setGameWon(false);
    setTimeLeft(45);
    setTimerActive(true);
    setTotalXP(0);
    setQuestions(generateQuestions(1));
    setLevel(1);
  };

  const nextLevel = () => {
    const newLevel = level + 1;
    setLevel(newLevel);
    
    const newQuestions = generateQuestions(newLevel);
    setQuestions(newQuestions);
    
    setCurrentQuestion(0);
    setLives(3);
    setCombo(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setGameOver(false);
    setGameWon(false);
    setTimeLeft(45);
    setTimerActive(true);
  };

  const getEmoji = () => {
    if (combo >= 5) return "🔥";
    if (combo >= 3) return "⚡";
    if (lives === 3) return "😊";
    if (lives === 2) return "😰";
    return "😱";
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      spelling: "✏️",
      grammar: "📝",
      vocabulary: "📖",
      synonym: "🔄",
      antonym: "↔️",
    };
    return icons[type] || "📚";
  };

  const getTypeName = (type: string) => {
    const names: Record<string, string> = {
      spelling: "Ortografia",
      grammar: "Gramática",
      vocabulary: "Vocabulário",
      synonym: "Sinônimo",
      antonym: "Antônimo",
    };
    return names[type] || "Língua";
  };

  if (gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success/20 via-secondary/20 to-info/20 flex items-center justify-center p-4">
        <ParticleExplosion particles={particles} />
        <Card className="max-w-2xl w-full shadow-glow border-success">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-32 h-32 bg-gradient-to-br from-secondary to-info rounded-full flex items-center justify-center animate-bounce">
                <Trophy className="w-20 h-20 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl mb-2">🎉 Excelente! 🎉</CardTitle>
            <p className="text-xl text-muted-foreground">
              Você completou o Nível {level}!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-secondary/10 rounded-xl">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-secondary">{score}</div>
                <div className="text-sm text-muted-foreground">Pontos</div>
              </div>
              <div className="text-center p-4 bg-success/10 rounded-xl">
                <div className="text-3xl mb-2">✅</div>
                <div className="text-2xl font-bold text-success">
                  {questions.length - (3 - lives)}
                </div>
                <div className="text-sm text-muted-foreground">Acertos</div>
              </div>
              <div className="text-center p-4 bg-info/10 rounded-xl">
                <div className="text-3xl mb-2">💎</div>
                <div className="text-2xl font-bold text-info">+{totalXP}</div>
                <div className="text-sm text-muted-foreground">XP Ganho</div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={nextLevel}
                className="flex-1 bg-gradient-to-r from-secondary to-info text-white"
                size="lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Próximo Nível
              </Button>
              <Link to="/child-dashboard" className="flex-1">
                <Button variant="outline" className="w-full" size="lg">
                  <Home className="w-5 h-5 mr-2" />
                  Voltar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-destructive/20 via-muted/20 to-secondary/20 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-glow border-destructive">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="text-8xl">😢</div>
            </div>
            <CardTitle className="text-4xl mb-2">Game Over!</CardTitle>
            <p className="text-xl text-muted-foreground">
              Continue praticando! Você vai melhorar!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-muted rounded-xl">
              <div className="text-xl mb-2">Você conseguiu</div>
              <div className="text-5xl font-bold text-secondary mb-2">{score}</div>
              <div className="text-lg text-muted-foreground">pontos</div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={resetGame}
                className="flex-1 bg-gradient-to-r from-secondary to-info text-white"
                size="lg"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Tentar Novamente
              </Button>
              <Link to="/child-dashboard" className="flex-1">
                <Button variant="outline" className="w-full" size="lg">
                  <Home className="w-5 h-5 mr-2" />
                  Voltar
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary/10 via-info/10 to-accent/10 p-4">
      <ParticleExplosion particles={particles} />
      
      {/* Header */}
      <div className="container mx-auto max-w-4xl mb-6">
        <div className="flex items-center justify-between bg-card/80 backdrop-blur-sm rounded-2xl p-4 shadow-soft border border-border">
          <Link to="/child-dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Voltar
            </Button>
          </Link>

          <div className="flex items-center gap-4">
            <Badge variant="secondary" className="text-lg px-4 py-2">
              <BookOpen className="w-4 h-4 mr-2" />
              Nível {level}
            </Badge>

            <div className="flex items-center gap-2 bg-secondary/10 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 text-warning fill-warning" />
              <span className="font-bold">{score}</span>
            </div>

            <div className="flex items-center gap-1">
              {[...Array(3)].map((_, i) => (
                <Heart
                  key={i}
                  className={`w-6 h-6 ${
                    i < lives
                      ? "text-destructive fill-destructive"
                      : "text-muted"
                  }`}
                />
              ))}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSoundEnabled(!soundEnabled)}
            >
              {soundEnabled ? (
                <Volume2 className="w-5 h-5" />
              ) : (
                <VolumeX className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="container mx-auto max-w-4xl">
        <Card className="shadow-glow border-secondary/20">
          <CardHeader>
            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">
                  Questão {currentQuestion + 1} de {questions.length}
                </span>
                <Badge variant="outline" className="text-xs">
                  {getTypeIcon(currentQ.type)} {getTypeName(currentQ.type)}
                </Badge>
              </div>
              <Progress
                value={((currentQuestion + 1) / questions.length) * 100}
                className="h-3"
              />
            </div>

            {/* Timer & Combo */}
            <div className="flex items-center justify-between bg-muted rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="text-3xl">{getEmoji()}</div>
                {combo > 1 && (
                  <Badge variant="default" className="bg-gradient-to-r from-secondary to-info text-white animate-pulse">
                    <Zap className="w-4 h-4 mr-1" />
                    {combo}x Combo!
                  </Badge>
                )}
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary">{timeLeft}s</div>
                <div className="text-xs text-muted-foreground">Tempo restante</div>
              </div>
            </div>

            {/* Question */}
            <CardTitle className="text-center">
              <div className="text-4xl font-bold text-secondary mb-4 p-6 bg-gradient-to-br from-secondary/10 to-info/10 rounded-2xl">
                {currentQ.question}
              </div>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {/* Answer Options */}
            <div className="grid grid-cols-1 gap-3 mb-6">
              {currentQ.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = option === currentQ.correct;
                
                let buttonClass = "h-20 text-xl font-semibold transition-all hover:scale-102 hover:shadow-glow text-left px-6";
                
                if (showFeedback) {
                  if (isSelected && isCorrect) {
                    buttonClass += " bg-success text-success-foreground border-success animate-bounce";
                  } else if (isSelected && !isCorrect) {
                    buttonClass += " bg-destructive text-destructive-foreground border-destructive shake";
                  } else if (isCorrectOption) {
                    buttonClass += " bg-success text-success-foreground border-success";
                  }
                }

                return (
                  <Button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    disabled={showFeedback}
                    className={buttonClass}
                    variant={showFeedback ? "default" : "outline"}
                    size="lg"
                  >
                    <span className="flex items-center justify-between w-full">
                      <span>{option}</span>
                      {showFeedback && isCorrectOption && <span className="text-2xl">✓</span>}
                      {showFeedback && isSelected && !isCorrect && <span className="text-2xl">✗</span>}
                    </span>
                  </Button>
                );
              })}
            </div>

            {/* Feedback */}
            {showFeedback && (
              <div
                className={`text-center p-6 rounded-xl animate-fade-in ${
                  isCorrect
                    ? "bg-success/20 border-2 border-success"
                    : "bg-destructive/20 border-2 border-destructive"
                }`}
              >
                <div className="text-6xl mb-2">
                  {isCorrect ? "🎉" : "📚"}
                </div>
                <div className="text-2xl font-bold mb-2">
                  {isCorrect ? "Muito bem!" : "Ops! Continue tentando!"}
                </div>
                {isCorrect && (
                  <div className="text-muted-foreground mb-2">
                    +{150 + combo * 75 + Math.floor(timeLeft * 3)} pontos!
                  </div>
                )}
                {currentQ.explanation && (
                  <div className="mt-3 text-sm bg-card/50 p-3 rounded-lg">
                    💡 <strong>Dica:</strong> {currentQ.explanation}
                  </div>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        
        .shake {
          animation: shake 0.5s;
        }

        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default LanguageExplorers;
