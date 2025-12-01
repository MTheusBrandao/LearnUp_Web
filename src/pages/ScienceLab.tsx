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
  FlaskConical,
  Microscope,
  Atom,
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
  type: "biology" | "physics" | "chemistry" | "astronomy" | "nature";
  explanation?: string;
  emoji?: string;
}

const ScienceLab = () => {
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
  const [timeLeft, setTimeLeft] = useState(40);
  const [timerActive, setTimerActive] = useState(true);
  const [totalXP, setTotalXP] = useState(0);
  
  const { particles, createExplosion } = useParticleExplosion();

  // Banco de questões por nível
  const generateQuestions = (currentLevel: number = level): Question[] => {
    const questionsBank = {
      1: [ // Nível 1: Ciências Básicas
        {
          id: 1,
          question: "Quantos planetas existem no Sistema Solar?",
          options: ["8 planetas", "7 planetas", "9 planetas", "10 planetas"],
          correct: "8 planetas",
          type: "astronomy" as const,
          difficulty: "easy" as const,
          explanation: "São 8 planetas: Mercúrio, Vênus, Terra, Marte, Júpiter, Saturno, Urano e Netuno.",
          emoji: "🌍"
        },
        {
          id: 2,
          question: "O que as plantas precisam para fazer fotossíntese?",
          options: ["Luz solar", "Escuridão", "Frio", "Vento"],
          correct: "Luz solar",
          type: "biology" as const,
          difficulty: "easy" as const,
          explanation: "As plantas usam luz solar, água e CO₂ para produzir seu alimento!",
          emoji: "🌱"
        },
        {
          id: 3,
          question: "Qual é o estado da água no gelo?",
          options: ["Sólido", "Líquido", "Gasoso", "Plasma"],
          correct: "Sólido",
          type: "physics" as const,
          difficulty: "easy" as const,
          explanation: "O gelo é água no estado sólido.",
          emoji: "🧊"
        },
        {
          id: 4,
          question: "Qual animal é o maior do planeta?",
          options: ["Baleia Azul", "Elefante", "Girafa", "Tubarão"],
          correct: "Baleia Azul",
          type: "biology" as const,
          difficulty: "easy" as const,
          emoji: "🐋"
        },
        {
          id: 5,
          question: "O que acontece quando misturamos azul e amarelo?",
          options: ["Verde", "Roxo", "Laranja", "Marrom"],
          correct: "Verde",
          type: "physics" as const,
          difficulty: "easy" as const,
          emoji: "🎨"
        },
      ],
      2: [ // Nível 2: Corpo Humano e Natureza
        {
          id: 1,
          question: "Quantos ossos tem o corpo humano adulto?",
          options: ["206 ossos", "106 ossos", "306 ossos", "156 ossos"],
          correct: "206 ossos",
          type: "biology" as const,
          difficulty: "medium" as const,
          explanation: "Um adulto tem 206 ossos, mas bebês nascem com cerca de 300!",
          emoji: "🦴"
        },
        {
          id: 2,
          question: "Qual é o maior órgão do corpo humano?",
          options: ["Pele", "Fígado", "Coração", "Cérebro"],
          correct: "Pele",
          type: "biology" as const,
          difficulty: "medium" as const,
          explanation: "A pele é o maior órgão e protege todo o nosso corpo!",
          emoji: "👤"
        },
        {
          id: 3,
          question: "Como chamamos os animais que comem apenas plantas?",
          options: ["Herbívoros", "Carnívoros", "Onívoros", "Detritívoros"],
          correct: "Herbívoros",
          type: "nature" as const,
          difficulty: "medium" as const,
          emoji: "🦌"
        },
        {
          id: 4,
          question: "Qual é a velocidade da luz?",
          options: ["300.000 km/s", "150.000 km/s", "500.000 km/s", "100.000 km/s"],
          correct: "300.000 km/s",
          type: "physics" as const,
          difficulty: "medium" as const,
          explanation: "A luz viaja a aproximadamente 300.000 km por segundo!",
          emoji: "⚡"
        },
        {
          id: 5,
          question: "Qual gás as plantas liberam na fotossíntese?",
          options: ["Oxigênio", "Gás Carbônico", "Nitrogênio", "Hidrogênio"],
          correct: "Oxigênio",
          type: "biology" as const,
          difficulty: "medium" as const,
          explanation: "As plantas absorvem CO₂ e liberam O₂ que respiramos!",
          emoji: "🌿"
        },
      ],
      3: [ // Nível 3: Química e Física
        {
          id: 1,
          question: "Qual é o símbolo químico da água?",
          options: ["H₂O", "CO₂", "O₂", "H₂"],
          correct: "H₂O",
          type: "chemistry" as const,
          difficulty: "medium" as const,
          explanation: "H₂O significa 2 átomos de Hidrogênio e 1 de Oxigênio!",
          emoji: "💧"
        },
        {
          id: 2,
          question: "O que estuda a Astronomia?",
          options: ["Estrelas e planetas", "Animais", "Plantas", "Rochas"],
          correct: "Estrelas e planetas",
          type: "astronomy" as const,
          difficulty: "medium" as const,
          emoji: "🔭"
        },
        {
          id: 3,
          question: "Qual planeta é conhecido como Planeta Vermelho?",
          options: ["Marte", "Vênus", "Júpiter", "Mercúrio"],
          correct: "Marte",
          type: "astronomy" as const,
          difficulty: "medium" as const,
          explanation: "Marte tem uma cor avermelhada por causa do ferro oxidado!",
          emoji: "🔴"
        },
        {
          id: 4,
          question: "O que é a evaporação?",
          options: ["Água virando vapor", "Vapor virando água", "Gelo derretendo", "Água congelando"],
          correct: "Água virando vapor",
          type: "physics" as const,
          difficulty: "medium" as const,
          emoji: "☁️"
        },
        {
          id: 5,
          question: "Qual é o metal líquido à temperatura ambiente?",
          options: ["Mercúrio", "Ferro", "Ouro", "Cobre"],
          correct: "Mercúrio",
          type: "chemistry" as const,
          difficulty: "hard" as const,
          explanation: "O mercúrio é o único metal que é líquido em temperatura ambiente!",
          emoji: "🌡️"
        },
      ],
      4: [ // Nível 4: Ciências Avançadas
        {
          id: 1,
          question: "Qual é a menor unidade da matéria?",
          options: ["Átomo", "Molécula", "Célula", "Elétron"],
          correct: "Átomo",
          type: "chemistry" as const,
          difficulty: "hard" as const,
          explanation: "O átomo é a menor unidade que mantém as propriedades de um elemento!",
          emoji: "⚛️"
        },
        {
          id: 2,
          question: "Quantos cromossomos tem uma célula humana?",
          options: ["46 cromossomos", "23 cromossomos", "92 cromossomos", "48 cromossomos"],
          correct: "46 cromossomos",
          type: "biology" as const,
          difficulty: "hard" as const,
          explanation: "São 23 pares, totalizando 46 cromossomos!",
          emoji: "🧬"
        },
        {
          id: 3,
          question: "O que é a força da gravidade?",
          options: ["Força que atrai objetos", "Força que repele objetos", "Energia elétrica", "Energia térmica"],
          correct: "Força que atrai objetos",
          type: "physics" as const,
          difficulty: "hard" as const,
          explanation: "A gravidade mantém os planetas em órbita e nos mantém no chão!",
          emoji: "🌍"
        },
        {
          id: 4,
          question: "Qual processo transforma gás carbônico em oxigênio?",
          options: ["Fotossíntese", "Respiração", "Digestão", "Fermentação"],
          correct: "Fotossíntese",
          type: "biology" as const,
          difficulty: "hard" as const,
          emoji: "🌳"
        },
        {
          id: 5,
          question: "Qual é a temperatura de ebulição da água?",
          options: ["100°C", "0°C", "50°C", "200°C"],
          correct: "100°C",
          type: "physics" as const,
          difficulty: "hard" as const,
          explanation: "Ao nível do mar, a água ferve a 100°C!",
          emoji: "🔥"
        },
      ],
    };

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
        setTimeLeft(40);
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
    
    const basePoints = 200;
    const comboBonus = newCombo * 100;
    const timeBonus = Math.floor(timeLeft * 4);
    const earnedXP = basePoints + comboBonus + timeBonus;
    
    setScore(score + earnedXP);
    setTotalXP(totalXP + earnedXP);
    
    playSound("correct");
    createExplosion(window.innerWidth / 2, window.innerHeight / 2, "success");

    setTimeout(() => {
      if (currentQuestion + 1 >= questions.length) {
        setGameWon(true);
        playSound("win");
        createExplosion(window.innerWidth / 2, window.innerHeight / 2, "accent");
      } else {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setShowFeedback(false);
        setTimeLeft(40);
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
    setTimeLeft(40);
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
    setTimeLeft(40);
    setTimerActive(true);
  };

  const getEmoji = () => {
    if (combo >= 5) return "🔥";
    if (combo >= 3) return "⚡";
    if (lives === 3) return "🤓";
    if (lives === 2) return "😰";
    return "😱";
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      biology: "🧬",
      physics: "⚡",
      chemistry: "⚗️",
      astronomy: "🌌",
      nature: "🌿",
    };
    return icons[type] || "🔬";
  };

  const getTypeName = (type: string) => {
    const names: Record<string, string> = {
      biology: "Biologia",
      physics: "Física",
      chemistry: "Química",
      astronomy: "Astronomia",
      nature: "Natureza",
    };
    return names[type] || "Ciências";
  };

  if (gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success/20 via-accent/20 to-warning/20 flex items-center justify-center p-4">
        <ParticleExplosion particles={particles} />
        <Card className="max-w-2xl w-full shadow-glow border-success">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-32 h-32 bg-gradient-to-br from-accent to-warning rounded-full flex items-center justify-center animate-bounce">
                <Trophy className="w-20 h-20 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl mb-2">🎉 Incrível! 🎉</CardTitle>
            <p className="text-xl text-muted-foreground">
              Você dominou o Nível {level} de Ciências!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-accent/10 rounded-xl">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-accent">{score}</div>
                <div className="text-sm text-muted-foreground">Pontos</div>
              </div>
              <div className="text-center p-4 bg-success/10 rounded-xl">
                <div className="text-3xl mb-2">✅</div>
                <div className="text-2xl font-bold text-success">
                  {questions.length - (3 - lives)}
                </div>
                <div className="text-sm text-muted-foreground">Acertos</div>
              </div>
              <div className="text-center p-4 bg-warning/10 rounded-xl">
                <div className="text-3xl mb-2">💎</div>
                <div className="text-2xl font-bold text-warning">+{totalXP}</div>
                <div className="text-sm text-muted-foreground">XP Ganho</div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={nextLevel}
                className="flex-1 bg-gradient-to-r from-accent to-warning text-white"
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
      <div className="min-h-screen bg-gradient-to-br from-destructive/20 via-muted/20 to-accent/20 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-glow border-destructive">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="text-8xl">🧪</div>
            </div>
            <CardTitle className="text-4xl mb-2">Experimento Falhou!</CardTitle>
            <p className="text-xl text-muted-foreground">
              Todo cientista erra! Tente novamente!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-muted rounded-xl">
              <div className="text-xl mb-2">Você conseguiu</div>
              <div className="text-5xl font-bold text-accent mb-2">{score}</div>
              <div className="text-lg text-muted-foreground">pontos</div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={resetGame}
                className="flex-1 bg-gradient-to-r from-accent to-warning text-white"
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
    <div className="min-h-screen bg-gradient-to-br from-accent/10 via-warning/10 to-success/10 p-4">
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
            <Badge variant="secondary" className="text-lg px-4 py-2 bg-gradient-to-r from-accent to-warning text-white">
              <FlaskConical className="w-4 h-4 mr-2" />
              Nível {level}
            </Badge>

            <div className="flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full">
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
        <Card className="shadow-glow border-accent/20">
          <CardHeader>
            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">
                  Experimento {currentQuestion + 1} de {questions.length}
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
                  <Badge variant="default" className="bg-gradient-to-r from-accent to-warning text-white animate-pulse">
                    <Zap className="w-4 h-4 mr-1" />
                    {combo}x Combo!
                  </Badge>
                )}
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-accent">{timeLeft}s</div>
                <div className="text-xs text-muted-foreground">Tempo restante</div>
              </div>
            </div>

            {/* Question */}
            <CardTitle className="text-center">
              <div className="text-3xl font-bold text-accent mb-4 p-6 bg-gradient-to-br from-accent/10 to-warning/10 rounded-2xl">
                {currentQ.emoji && <div className="text-6xl mb-3">{currentQ.emoji}</div>}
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
                  {isCorrect ? "🎉" : "🔬"}
                </div>
                <div className="text-2xl font-bold mb-2">
                  {isCorrect ? "Experimento bem-sucedido!" : "Ops! Vamos tentar de novo!"}
                </div>
                {isCorrect && (
                  <div className="text-muted-foreground mb-2">
                    +{200 + combo * 100 + Math.floor(timeLeft * 4)} pontos!
                  </div>
                )}
                {currentQ.explanation && (
                  <div className="mt-3 text-sm bg-card/50 p-3 rounded-lg">
                    💡 <strong>Você sabia?</strong> {currentQ.explanation}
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

export default ScienceLab;
