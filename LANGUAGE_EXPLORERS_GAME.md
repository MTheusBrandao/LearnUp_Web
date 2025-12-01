# 📚 Exploradores da Língua

## 📝 Descrição
"Exploradores da Língua" é um jogo educativo que torna o aprendizado de Português divertido e interativo! Os jogadores exploram ortografia, gramática, vocabulário, sinônimos e antônimos através de desafios progressivos.

## ✨ Características Principais

### 🎯 Tipos de Desafios

1. **✏️ Ortografia** - Aprenda a escrever corretamente
   - Palavras do dia a dia
   - Regras de acentuação
   - Uso correto de letras

2. **📝 Gramática** - Domine as regras da língua
   - Plural e singular
   - Tempos verbais
   - Gênero (masculino/feminino)
   - Concordância

3. **📖 Vocabulário** - Expanda seu conhecimento
   - Significado de palavras
   - Palavras complexas
   - Expressões idiomáticas

4. **🔄 Sinônimos** - Palavras com significados semelhantes
   - Enriqueça seu vocabulário
   - Aprenda alternativas para expressar ideias

5. **↔️ Antônimos** - Palavras com significados opostos
   - Compreenda contrastes
   - Amplie seu entendimento

### 📊 Progressão de Níveis

- **Nível 1: Ortografia Básica** 🟢
  - Palavras simples do cotidiano
  - Casa, Escola, Cachorro, Flor
  - Dificuldade: Fácil

- **Nível 2: Sinônimos e Antônimos** 🟡
  - Conceitos de palavras parecidas e opostas
  - Feliz/Alegre, Grande/Pequeno
  - Dificuldade: Fácil/Média

- **Nível 3: Gramática** 🟠
  - Plurais, tempos verbais, gêneros
  - Animal/Animais, Fui/Foi
  - Dificuldade: Média

- **Nível 4: Vocabulário Avançado** 🔴
  - Palavras complexas e sofisticadas
  - Eloquente, Perspicaz, Dilema
  - Dificuldade: Difícil

### 🎮 Mecânicas de Jogo

- **Sistema de Pontuação**:
  - Pontos base: 150 pontos por resposta correta
  - Combo bonus: +75 pontos por cada resposta consecutiva correta
  - Time bonus: +3 pontos por segundo restante

- **Sistema de Vidas**: 3 corações ❤️ - perde uma vida a cada erro

- **Timer**: 45 segundos por questão (mais tempo que matemática)

- **Explicações**: Algumas questões incluem dicas educativas após responder

### 🎨 Elementos Visuais

- **Cores Temáticas**: Gradiente de secundário para info (azul/verde)
- **Animações de Partículas**: Explosões ao acertar
- **Feedback Visual Detalhado**:
  - ✓ Verde para acertos
  - ✗ Vermelho para erros
  - 💡 Dicas e explicações
- **Badges de Tipo**: Cada questão mostra seu tipo (✏️📝📖🔄↔️)

### 🎵 Sistema de Áudio

- Sons de feedback para acertos e erros
- Sons de vitória e derrota
- Controle de som ativável/desativável

### 🏆 Sistema de Recompensas

- XP acumulado maior que matemática
- Estatísticas detalhadas na tela de vitória
- Progressão contínua entre níveis
- Score acumulado

## 🎮 Como Jogar

1. **Acesse o Dashboard Infantil**
2. **Clique em "Jogar Agora!" no card "Exploradores da Língua"**
3. **Leia a questão com atenção**
4. **Escolha a resposta correta**
5. **Aprenda com as explicações** (quando disponíveis)
6. **Complete 5 questões** para passar de nível
7. **Não perca todas as 3 vidas!**

## 🎓 Objetivos Pedagógicos

- ✅ Melhorar ortografia e escrita
- ✅ Compreender regras gramaticais
- ✅ Expandir vocabulário
- ✅ Desenvolver raciocínio linguístico
- ✅ Aumentar confiança na leitura e escrita
- ✅ Aprender de forma lúdica e engajadora

## 📚 Conteúdo Educativo

### Nível 1 - Exemplos
- Casa vs Caza
- Cachorro vs Xachorro
- Escola vs Iscola
- Flor (escrita correta)
- Em cima vs Em sima

### Nível 2 - Exemplos
- Feliz = Alegre (sinônimo)
- Grande ≠ Pequeno (antônimo)
- Bonito = Belo
- Claro ≠ Escuro
- Rápido = Veloz

### Nível 3 - Exemplos
- Animal → Animais
- Eu fui (passado)
- Rei → Rainha
- Pão → Pães
- Concordância nominal

### Nível 4 - Exemplos
- Eloquente (que fala bem)
- Perspicaz (inteligente)
- Dilema (decisão difícil)
- Altruísta (generoso)
- Efêmero ≠ Duradouro

## 🛠️ Tecnologias Utilizadas

- **React** com TypeScript
- **React Router** para navegação
- **TailwindCSS** para estilização
- **Lucide React** para ícones
- **Custom Hooks**: useParticleExplosion
- **Web Audio API** para sons

## 📊 Estrutura de Dados

```typescript
interface Question {
  id: number;
  question: string;          // Pergunta
  options: string[];         // 4 opções
  correct: string;           // Resposta correta
  difficulty: "easy" | "medium" | "hard";
  type: "spelling" | "grammar" | "vocabulary" | "synonym" | "antonym";
  explanation?: string;      // Dica opcional
}
```

## 🎯 Diferenciais

- ⏱️ **Mais tempo**: 45s vs 30s (matemática)
- 💬 **Explicações**: Feedback educativo
- 📊 **Mais pontos**: 150 pontos base vs 100
- 🎨 **Visual único**: Tema azul/verde
- 📚 **5 tipos de questões** diferentes

## 🚀 Próximas Melhorias

- [ ] Mais níveis (5+)
- [ ] Banco maior de questões
- [ ] Sistema de conquistas por tipo
- [ ] Modo de prática livre
- [ ] Ditado de palavras com reconhecimento de voz
- [ ] Histórias interativas
- [ ] Desafios de interpretação de texto
- [ ] Mini-jogos de palavras cruzadas

## 📱 Acesso

Rota: `/language-explorers`

Ou através do Dashboard Infantil clicando no card "Exploradores da Língua".

## 🎓 Alinhamento Pedagógico

Este jogo está alinhado com:
- Base Nacional Comum Curricular (BNCC)
- Competências de leitura e escrita
- Desenvolvimento cognitivo infantil
- Aprendizagem através de gamificação

---

📚 Desenvolvido com ❤️ para tornar o aprendizado de Português uma aventura emocionante!
