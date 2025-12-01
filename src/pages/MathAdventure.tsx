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
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useParticleExplosion } from "@/hooks/useParticleExplosion";
import ParticleExplosion from "@/components/ParticleExplosion";

interface Question {
  id: number;
  question: string;
  options: number[];
  correct: number;
  difficulty: "easy" | "medium" | "hard";
  type: "addition" | "subtraction" | "multiplication" | "division";
}

const MathAdventure = () => {
  const navigate = useNavigate();
  const [level, setLevel] = useState(1);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [combo, setCombo] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(30);
  const [timerActive, setTimerActive] = useState(true);
  const [totalXP, setTotalXP] = useState(0);
  
  const { particles, createExplosion } = useParticleExplosion();

  // Gerar questões dinâmicas baseadas no nível
  const generateQuestions = (currentLevel: number = level): Question[] => {
    const questions: Question[] = [];
    const questionsPerLevel = 5;

    for (let i = 0; i < questionsPerLevel; i++) {
      let num1: number, num2: number, answer: number;
      let type: Question["type"];
      let difficulty: Question["difficulty"];

      if (currentLevel === 1) {
        // Nível 1: Adição simples
        type = "addition";
        difficulty = "easy";
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        answer = num1 + num2;
      } else if (currentLevel === 2) {
        // Nível 2: Adição e Subtração
        type = Math.random() > 0.5 ? "addition" : "subtraction";
        difficulty = "easy";
        num1 = Math.floor(Math.random() * 20) + 1;
        num2 = Math.floor(Math.random() * (type === "subtraction" ? num1 : 20)) + 1;
        answer = type === "addition" ? num1 + num2 : num1 - num2;
      } else if (currentLevel === 3) {
        // Nível 3: Multiplicação simples
        type = "multiplication";
        difficulty = "medium";
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        answer = num1 * num2;
      } else {
        // Nível 4+: Divisão e operações mistas
        const rand = Math.random();
        if (rand < 0.25) type = "addition";
        else if (rand < 0.5) type = "subtraction";
        else if (rand < 0.75) type = "multiplication";
        else type = "division";
        
        difficulty = "hard";
        
        if (type === "division") {
          num2 = Math.floor(Math.random() * 10) + 1;
          answer = Math.floor(Math.random() * 10) + 1;
          num1 = num2 * answer;
        } else {
          num1 = Math.floor(Math.random() * 50) + 1;
          num2 = Math.floor(Math.random() * (type === "subtraction" ? num1 : 50)) + 1;
          
          if (type === "addition") answer = num1 + num2;
          else if (type === "subtraction") answer = num1 - num2;
          else answer = num1 * num2;
        }
      }

      const operators = {
        addition: "+",
        subtraction: "-",
        multiplication: "×",
        division: "÷",
      };

      // Gerar opções de resposta
      const options = [answer];
      while (options.length < 4) {
        const wrongAnswer = answer + Math.floor(Math.random() * 10) - 5;
        if (wrongAnswer !== answer && wrongAnswer > 0 && !options.includes(wrongAnswer)) {
          options.push(wrongAnswer);
        }
      }
      
      // Embaralhar opções
      options.sort(() => Math.random() - 0.5);

      questions.push({
        id: i + 1,
        question: `${num1} ${operators[type]} ${num2} = ?`,
        options,
        correct: answer,
        difficulty,
        type,
      });
    }

    return questions;
  };

  const [questions, setQuestions] = useState<Question[]>(generateQuestions());

  const playSound = useCallback((type: "correct" | "wrong" | "win" | "lose") => {
    if (!soundEnabled) return;
    
    try {
      // Aqui você pode adicionar sons reais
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

  const handleAnswer = (answer: number) => {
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
    
    const basePoints = 100;
    const comboBonus = newCombo * 50;
    const timeBonus = Math.floor(timeLeft * 5);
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
        setTimeLeft(30);
        setTimerActive(true);
      }
    }, 1500);
  };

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
        setTimeLeft(30);
        setTimerActive(true);
      }, 1500);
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
    setTimeLeft(30);
    setTimerActive(true);
    setTotalXP(0);
  };

  const nextLevel = () => {
    const newLevel = level + 1;
    setLevel(newLevel);
    
    // Gera novas questões para o próximo nível
    const newQuestions = generateQuestions(newLevel);
    setQuestions(newQuestions);
    
    setCurrentQuestion(0);
    // Mantém o score acumulado
    setLives(3);
    setCombo(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
    setShowFeedback(false);
    setGameOver(false);
    setGameWon(false);
    setTimeLeft(30);
    setTimerActive(true);
  };

  const getEmoji = () => {
    if (combo >= 5) return "🔥";
    if (combo >= 3) return "⚡";
    if (lives === 3) return "😊";
    if (lives === 2) return "😰";
    return "😱";
  };

  if (gameWon) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success/20 via-primary/20 to-warning/20 flex items-center justify-center p-4">
        <ParticleExplosion particles={particles} />
        <Card className="max-w-2xl w-full shadow-glow border-success">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-32 h-32 bg-gradient-to-br from-warning to-accent rounded-full flex items-center justify-center animate-bounce">
                <Trophy className="w-20 h-20 text-white" />
              </div>
            </div>
            <CardTitle className="text-4xl mb-2">🎉 Parabéns! 🎉</CardTitle>
            <p className="text-xl text-muted-foreground">
              Você completou o Nível {level}!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-primary/10 rounded-xl">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-2xl font-bold text-primary">{score}</div>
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
                className="flex-1 bg-gradient-to-r from-primary to-accent text-white"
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
      <div className="min-h-screen bg-gradient-to-br from-destructive/20 via-muted/20 to-warning/20 flex items-center justify-center p-4">
        <Card className="max-w-2xl w-full shadow-glow border-destructive">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="text-8xl">😢</div>
            </div>
            <CardTitle className="text-4xl mb-2">Game Over!</CardTitle>
            <p className="text-xl text-muted-foreground">
              Não desista! Tente novamente!
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-muted rounded-xl">
              <div className="text-xl mb-2">Você conseguiu</div>
              <div className="text-5xl font-bold text-primary mb-2">{score}</div>
              <div className="text-lg text-muted-foreground">pontos</div>
            </div>

            <div className="flex gap-3">
              <Button
                onClick={resetGame}
                className="flex-1 bg-gradient-to-r from-primary to-secondary text-white"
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
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4">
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
              <Trophy className="w-4 h-4 mr-2" />
              Nível {level}
            </Badge>

            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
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
        <Card className="shadow-glow border-primary/20">
          <CardHeader>
            {/* Progress */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">
                  Questão {currentQuestion + 1} de {questions.length}
                </span>
                <span className="text-sm font-bold">
                  {Math.round(((currentQuestion + 1) / questions.length) * 100)}%
                </span>
              </div>
              <Progress
                value={((currentQuestion + 1) / questions.length) * 100}
                className="h-3"
              />
            </div>

            {/* Timer */}
            <div className="flex items-center justify-between bg-muted rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="text-3xl">{getEmoji()}</div>
                {combo > 1 && (
                  <Badge variant="default" className="bg-gradient-to-r from-warning to-accent text-white animate-pulse">
                    <Zap className="w-4 h-4 mr-1" />
                    {combo}x Combo!
                  </Badge>
                )}
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-primary">{timeLeft}s</div>
                <div className="text-xs text-muted-foreground">Tempo restante</div>
              </div>
            </div>

            {/* Question */}
            <CardTitle className="text-center">
              <div className="text-6xl font-bold text-primary mb-4 p-8 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl">
                {currentQ.question}
              </div>
            </CardTitle>
          </CardHeader>

          <CardContent>
            {/* Answer Options */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {currentQ.options.map((option, index) => {
                const isSelected = selectedAnswer === option;
                const isCorrectOption = option === currentQ.correct;
                
                let buttonClass = "h-24 text-3xl font-bold transition-all hover:scale-105 hover:shadow-glow";
                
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
                    {option}
                    {showFeedback && isCorrectOption && " ✓"}
                    {showFeedback && isSelected && !isCorrect && " ✗"}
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
                  {isCorrect ? "🎉" : "😅"}
                </div>
                <div className="text-2xl font-bold mb-2">
                  {isCorrect ? "Correto!" : "Ops! Tente novamente!"}
                </div>
                {isCorrect && (
                  <div className="text-muted-foreground">
                    +{100 + combo * 50 + Math.floor(timeLeft * 5)} pontos!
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

export default MathAdventure;
