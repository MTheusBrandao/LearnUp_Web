# 🎮 Aventura da Matemática

## 📝 Descrição
"Aventura da Matemática" é um jogo educativo interativo desenvolvido para crianças aprenderem matemática de forma divertida! O jogo apresenta desafios progressivos que vão desde adição simples até operações mais complexas.

## ✨ Características

### 🎯 Mecânicas de Jogo
- **Sistema de Níveis Progressivos**: Cada nível aumenta a dificuldade das operações matemáticas
  - Nível 1: Adição simples (1-10)
  - Nível 2: Adição e Subtração (1-20)
  - Nível 3: Multiplicação (tabuada)
  - Nível 4+: Divisão e operações mistas

- **Sistema de Pontuação**:
  - Pontos base: 100 pontos por resposta correta
  - Combo bonus: +50 pontos por cada resposta consecutiva correta
  - Time bonus: +5 pontos por segundo restante no timer

- **Sistema de Vidas**: 3 corações ❤️ - perde uma vida a cada erro

### ⏱️ Timer
- 30 segundos para responder cada questão
- Pressão cronometrada para adicionar emoção
- Bonus de pontos por respostas rápidas

### 🎨 Elementos Visuais
- **Animações de Partículas**: Explosões coloridas ao acertar respostas
- **Feedback Visual**: 
  - ✓ Verde para respostas corretas
  - ✗ Vermelho para respostas incorretas
- **Emojis Dinâmicos**: Mudam baseado no desempenho
  - 🔥 Combo >= 5
  - ⚡ Combo >= 3
  - 😊 3 vidas
  - 😰 2 vidas
  - 😱 1 vida

### 🎵 Áudio
- Sons de feedback para acertos e erros
- Sons de vitória e derrota
- Opção de ligar/desligar o som

### 🏆 Sistema de Recompensas
- XP acumulado ao longo do jogo
- Tela de vitória com estatísticas detalhadas
- Opção de avançar para o próximo nível

## 🎮 Como Jogar

1. **Acesse o Dashboard Infantil**
2. **Clique em "Jogar Agora!" no card "Aventura da Matemática"**
3. **Resolva as questões**:
   - Leia a operação matemática
   - Escolha a resposta correta entre 4 opções
   - Responda antes que o tempo acabe!
4. **Conquiste 5 questões corretas** para passar de nível
5. **Não perca todas as 3 vidas!**

## 🛠️ Tecnologias Utilizadas

- **React** com TypeScript
- **React Router** para navegação
- **TailwindCSS** para estilização
- **Lucide React** para ícones
- **Custom Hooks**:
  - `useParticleExplosion` - Sistema de partículas animadas
- **Web Audio API** - Geração de sons sintéticos

## 📊 Estrutura do Código

```typescript
interface Question {
  id: number;
  question: string;        // Ex: "5 + 3 = ?"
  options: number[];       // 4 opções de resposta
  correct: number;         // Resposta correta
  difficulty: "easy" | "medium" | "hard";
  type: "addition" | "subtraction" | "multiplication" | "division";
}
```

## 🎯 Objetivos Pedagógicos

- Praticar operações matemáticas básicas
- Desenvolver agilidade mental
- Melhorar o raciocínio lógico
- Aprender de forma lúdica e divertida
- Sistema de progressão que motiva a continuar aprendendo

## 🚀 Próximos Passos / Melhorias Futuras

- [ ] Adicionar mais níveis (5+)
- [ ] Sistema de ranking global
- [ ] Multiplayer competitivo
- [ ] Sons personalizados (MP3/WAV)
- [ ] Mais tipos de operações (potenciação, raiz quadrada)
- [ ] Modo treino sem timer
- [ ] Personalização de avatar
- [ ] Conquistas especiais

## 📱 Acesso

O jogo pode ser acessado através da rota:
```
/math-adventure
```

Ou diretamente do Dashboard Infantil clicando no card "Aventura da Matemática".

---

Desenvolvido com ❤️ para tornar o aprendizado da matemática divertido!
