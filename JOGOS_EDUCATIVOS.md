# 🎮 Jogos Educativos LearnUp

Este documento apresenta os 3 jogos educativos completos desenvolvidos para a plataforma LearnUp Kids.

## 🎯 Visão Geral

A LearnUp oferece uma experiência gamificada de aprendizado com três jogos interativos que cobrem as principais áreas do conhecimento escolar:

| Jogo | Área | Pontos Base | Timer | Níveis | Status |
|------|------|-------------|-------|--------|--------|
| 🔢 **Aventura da Matemática** | Matemática | 100 | 30s | 4+ | ✅ Completo |
| 📚 **Exploradores da Língua** | Português | 150 | 45s | 4 | ✅ Completo |
| 🔬 **Laboratório de Ciências** | Ciências | 200 | 40s | 4 | ✅ Completo |

---

## 🔢 Aventura da Matemática

### 📝 Descrição
Jogo focado em operações matemáticas com dificuldade progressiva.

### ✨ Características
- **Operações**: Adição, Subtração, Multiplicação, Divisão
- **Timer**: 30 segundos por questão
- **Pontuação**: 100 base + 50 combo + 5/s tempo
- **Tema**: Roxo/Rosa (Primary)
- **Níveis**: 
  - Nível 1: Adição simples (1-10)
  - Nível 2: Adição e Subtração (1-20)
  - Nível 3: Multiplicação (tabuada)
  - Nível 4+: Todas operações incluindo divisão

### 🚀 Acesso
- **Rota**: `/math-adventure`
- **Card**: "Aventura da Matemática" no Dashboard

### 📖 Documentação Completa
[MATH_ADVENTURE_GAME.md](./MATH_ADVENTURE_GAME.md)

---

## 📚 Exploradores da Língua

### 📝 Descrição
Jogo focado em vocabulário, ortografia, gramática, sinônimos e antônimos.

### ✨ Características
- **Tipos de Questões**: 
  - ✏️ Ortografia
  - 📝 Gramática
  - 📖 Vocabulário
  - 🔄 Sinônimos
  - ↔️ Antônimos
- **Timer**: 45 segundos por questão (mais tempo para ler)
- **Pontuação**: 150 base + 75 combo + 3/s tempo
- **Tema**: Azul/Verde (Secondary/Info)
- **Níveis**:
  - Nível 1: Ortografia Básica
  - Nível 2: Sinônimos e Antônimos
  - Nível 3: Gramática
  - Nível 4: Vocabulário Avançado

### 🚀 Acesso
- **Rota**: `/language-explorers`
- **Card**: "Exploradores da Língua" no Dashboard

### 📖 Documentação Completa
[LANGUAGE_EXPLORERS_GAME.md](./LANGUAGE_EXPLORERS_GAME.md)

---

## 🔬 Laboratório de Ciências

### 📝 Descrição
Jogo focado em ciências naturais com experimentos e descobertas.

### ✨ Características
- **Áreas Científicas**:
  - 🧬 Biologia
  - ⚡ Física
  - ⚗️ Química
  - 🌌 Astronomia
  - 🌿 Natureza
- **Timer**: 40 segundos por questão
- **Pontuação**: 200 base + 100 combo + 4/s tempo (maior recompensa!)
- **Tema**: Laranja/Verde (Accent/Warning)
- **Emojis**: Cada questão tem emoji temático
- **Níveis**:
  - Nível 1: Ciências Básicas
  - Nível 2: Corpo Humano e Natureza
  - Nível 3: Química e Física
  - Nível 4: Ciências Avançadas

### 🚀 Acesso
- **Rota**: `/science-lab`
- **Card**: "Laboratório de Ciências" no Dashboard

### 📖 Documentação Completa
[SCIENCE_LAB_GAME.md](./SCIENCE_LAB_GAME.md)

---

## 🎮 Mecânicas Comuns

### Sistema de Vidas
- **3 corações** ❤️❤️❤️
- Perde 1 vida a cada erro
- Game Over ao perder todas as vidas
- Vidas resetadas a cada novo nível

### Sistema de Pontuação
Todos os jogos seguem a fórmula:
```
Pontos = Pontos Base + (Combo × Bonus) + (Tempo Restante × Multiplicador)
```

### Sistema de Combo
- Contador de acertos consecutivos
- Aumenta bonus de pontos
- Reseta ao errar
- Visual especial a partir de 3x combo

### Sistema de Níveis
- 5 questões por nível
- Dificuldade progressiva
- Score acumulado entre níveis
- Possibilidade de progressão infinita

### Feedback Visual
- ✓ Verde para acertos
- ✗ Vermelho para erros
- Animações de partículas
- Efeitos sonoros
- Mensagens motivadoras

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 18** com TypeScript
- **React Router DOM** - Navegação entre páginas
- **TailwindCSS** - Estilização responsiva
- **Lucide React** - Ícones modernos

### Components
- **shadcn/ui** - Componentes acessíveis
  - Button
  - Card
  - Badge
  - Progress
  - Toast

### Custom Hooks
- `useParticleExplosion` - Sistema de partículas animadas
- `useSound` - Gerenciamento de áudio
- `useMobile` - Detecção de dispositivos móveis

### Animações
- CSS Animations (shake, bounce, fade-in)
- Canvas API para partículas
- Web Audio API para sons

---

## 📊 Comparativo de Jogos

### Pontuação Máxima por Questão

| Jogo | Base | Combo 5x | Tempo 30s | **Total Máx** |
|------|------|----------|-----------|---------------|
| Matemática | 100 | 250 | 150 | **500** |
| Língua | 150 | 375 | 135 | **660** |
| Ciências | 200 | 500 | 160 | **860** 🏆 |

### Tempo de Jogo

| Característica | Matemática | Língua | Ciências |
|----------------|------------|--------|----------|
| Segundos/Questão | 30 | 45 | 40 |
| Tempo Total (5 questões) | 2:30 | 3:45 | 3:20 |
| Dificuldade Tempo | Alta ⚡ | Baixa ✅ | Média 👌 |

### Público-Alvo

| Jogo | Idade Recomendada | Habilidades |
|------|-------------------|-------------|
| Matemática | 7-12 anos | Cálculo rápido |
| Língua | 8-13 anos | Leitura, vocabulário |
| Ciências | 9-14 anos | Conhecimento geral |

---

## 🎯 Objetivos Pedagógicos

### Competências BNCC

**Matemática**
- Operações básicas
- Raciocínio lógico
- Cálculo mental
- Resolução de problemas

**Língua Portuguesa**
- Ortografia
- Gramática
- Vocabulário
- Interpretação

**Ciências da Natureza**
- Conhecimento científico
- Método científico
- Curiosidade
- Pensamento crítico

---

## 🚀 Como Testar Todos os Jogos

### Opção 1: Via Dashboard
1. Acesse `/child-dashboard`
2. Clique em qualquer card de jogo
3. Clique em "Jogar Agora!"

### Opção 2: Acesso Direto
- Matemática: `/math-adventure`
- Língua: `/language-explorers`
- Ciências: `/science-lab`

---

## 📁 Estrutura de Arquivos

```
src/
├── pages/
│   ├── MathAdventure.tsx       # Jogo de Matemática
│   ├── LanguageExplorers.tsx   # Jogo de Língua
│   ├── ScienceLab.tsx          # Jogo de Ciências
│   └── ChildDashboard.tsx      # Dashboard com cards
├── components/
│   ├── ParticleExplosion.tsx   # Sistema de partículas
│   └── ui/                     # Componentes shadcn/ui
├── hooks/
│   ├── useParticleExplosion.ts # Hook de partículas
│   └── useSound.ts             # Hook de áudio
└── App.tsx                     # Rotas principais
```

---

## 🎨 Design System

### Temas de Cores por Jogo

**Matemática** 🔢
```css
Primary: hsl(280, 85%, 65%)     /* Roxo */
Primary Glow: hsl(330, 85%, 65%) /* Rosa */
```

**Língua** 📚
```css
Secondary: hsl(220, 85%, 65%)    /* Azul */
Info: hsl(198, 93%, 60%)         /* Ciano */
```

**Ciências** 🔬
```css
Accent: hsl(198, 93%, 60%)       /* Laranja */
Warning: hsl(47, 96%, 53%)       /* Amarelo */
```

### Emojis Característicos

| Jogo | Emoji Principal | Vidas 3 | Combo 5x |
|------|----------------|---------|----------|
| Matemática | 🔢 | 😊 | 🔥 |
| Língua | 📚 | 😊 | 🔥 |
| Ciências | 🔬 | 🤓 | 🔥 |

---

## 🏆 Sistema de Progressão

### XP Total Possível

Por nível completo (5 questões perfeitas):
- **Matemática**: ~2,500 XP
- **Língua**: ~3,300 XP
- **Ciências**: ~4,300 XP

### Badges e Conquistas (Futuro)

Planejado para implementação:
- 🥉 Bronze: 10 questões corretas
- 🥈 Prata: 50 questões corretas
- 🥇 Ouro: 100 questões corretas
- 💎 Diamante: 500 questões corretas
- 👑 Mestre: Complete todos os níveis

---

## 🐛 Troubleshooting

### Jogo não carrega
- Verifique se todas as dependências estão instaladas
- Execute `npm install`
- Reinicie o servidor de desenvolvimento

### Som não funciona
- Verifique se o navegador permite Web Audio API
- Clique no botão de volume para ativar
- Alguns navegadores bloqueiam áudio automático

### Animações lentas
- Verifique o desempenho do dispositivo
- Reduza o número de partículas (se necessário)
- Use um navegador moderno

---

## 🔮 Roadmap Futuro

### Curto Prazo
- [ ] Adicionar mais 20 questões por jogo
- [ ] Sistema de conquistas completo
- [ ] Ranking global
- [ ] Modo treino (sem timer)

### Médio Prazo
- [ ] Jogo 4: "Mundo da História" 🏛️
- [ ] Multiplayer competitivo
- [ ] Chat entre jogadores
- [ ] Eventos especiais temáticos

### Longo Prazo
- [ ] App mobile nativo
- [ ] Realidade aumentada (AR)
- [ ] Personalização de avatares
- [ ] Criação de questões pela comunidade

---

## 📞 Suporte

Para dúvidas ou sugestões sobre os jogos:
- 📧 Email: suporte@learnup.com
- 💬 Discord: LearnUp Community
- 🐛 Issues: GitHub Repository

---

## 📄 Licença

© 2025 LearnUp. Todos os direitos reservados.

---

## 🎓 Créditos

**Desenvolvimento**: Equipe LearnUp
**Design**: Sistema shadcn/ui
**Ícones**: Lucide React
**Tipografia**: Inter, Geist Sans

---

**Desenvolvido com ❤️ para tornar o aprendizado uma aventura emocionante!**

🎮 **#LearnUp #EducaçãoGamificada #JogosEducativos #STEM**
