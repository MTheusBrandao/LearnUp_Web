# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

# LearnUp - Plataforma de Aprendizagem Gamificada

<div align="center">
  <img src="https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.8.3-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/Vite-5.4.19-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4.17-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</div>

## 📖 Sobre o Projeto

**LearnUp** é uma plataforma educacional inovadora que transforma o tempo de tela em aprendizado de qualidade. Desenvolvida com tecnologias modernas, oferece uma experiência gamificada alinhada à BNCC (Base Nacional Comum Curricular) para crianças de 6 a 12 anos.

### ✨ Características Principais

- 🎮 **Gamificação Completa**: Sistema de pontos, conquistas e recompensas
- 📊 **Dashboard para Pais**: Acompanhamento detalhado do progresso educacional
- 🎯 **Alinhamento BNCC**: Conteúdo pedagógico fundamentado
- 📈 **Relatórios Automáticos**: Análise de desempenho e evolução
- 🎨 **Interface Pixel Art**: Design atrativo e amigável para crianças
- 🔒 **Controle Parental**: Gestão completa do tempo e atividades

## 🚀 Tecnologias Utilizadas

Este projeto foi construído com um stack moderno e robusto:

- **[React 18.3.1](https://react.dev/)** - Biblioteca JavaScript para construção de interfaces
- **[TypeScript 5.8.3](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[Vite 5.4.19](https://vitejs.dev/)** - Build tool de nova geração
- **[Tailwind CSS 3.4.17](https://tailwindcss.com/)** - Framework CSS utilitário
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes de UI reutilizáveis
- **[Radix UI](https://www.radix-ui.com/)** - Componentes acessíveis e não estilizados
- **[React Router DOM 6.30.1](https://reactrouter.com/)** - Roteamento para aplicações React
- **[TanStack Query 5.83.0](https://tanstack.com/query)** - Gerenciamento de estado assíncrono
- **[Lucide React](https://lucide.dev/)** - Biblioteca de ícones
- **[React Hook Form 7.61.1](https://react-hook-form.com/)** - Gerenciamento de formulários
- **[Zod 3.25.76](https://zod.dev/)** - Validação de esquemas TypeScript

## 📋 Pré-requisitos

Antes de começar, você precisará ter instalado em sua máquina:

- **Node.js** (versão 18 ou superior) - [Download](https://nodejs.org/)
- **npm** (geralmente vem com Node.js) ou **yarn**
- **Git** - [Download](https://git-scm.com/)

## 🔧 Instalação e Configuração

### 1️⃣ Clone o Repositório

```bash
git clone https://github.com/seu-usuario/learnup.git
cd learnup
```

### 2️⃣ Instale as Dependências

```bash
npm install
```

ou com yarn:

```bash
yarn install
```

### 3️⃣ Inicie o Servidor de Desenvolvimento

```bash
npm run dev
```

A aplicação estará disponível em `http://localhost:8080`

## 📜 Scripts Disponíveis

```bash
# Inicia o servidor de desenvolvimento
npm run dev

# Compila para produção
npm run build

# Compila para desenvolvimento
npm run build:dev

# Visualiza a build de produção localmente
npm run preview

# Executa o linter
npm run lint
```

## 📁 Estrutura do Projeto

```
LearnUp/
├── public/                 # Arquivos estáticos
├── src/
│   ├── assets/            # Imagens e recursos
│   ├── components/        # Componentes React
│   │   ├── ui/           # Componentes de UI reutilizáveis
│   │   ├── Features.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Pricing.tsx
│   │   └── Team.tsx
│   ├── hooks/            # Custom hooks React
│   ├── lib/              # Utilitários e helpers
│   ├── pages/            # Páginas da aplicação
│   │   ├── Index.tsx
│   │   ├── Login.tsx
│   │   ├── ChildDashboard.tsx
│   │   ├── ParentDashboard.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Ponto de entrada
│   └── index.css         # Estilos globais
├── .gitignore
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
└── README.md
```

## 🎨 Recursos Visuais

- **Design System**: Baseado em Pixel Art com tema gamificado
- **Responsivo**: Otimizado para desktop, tablet e mobile
- **Acessibilidade**: Componentes seguindo padrões WCAG
- **Animações**: Efeitos visuais suaves e performáticos
- **Temas**: Suporte a modo claro e escuro

## 🔐 Funcionalidades

### Para Crianças
- Dashboard interativo com jogos educacionais
- Sistema de conquistas e recompensas
- Progresso visual em tempo real
- Avatares personalizáveis

### Para Pais
- Painel de controle completo
- Relatórios detalhados de desempenho
- Gestão de tempo de uso
- Configuração de metas educacionais

## 🤝 Contribuindo

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👥 Equipe

Desenvolvido com 💚 pela equipe LearnUp

## 📞 Contato

- **Email**: contato@learnup.com.br
- **Website**: [www.learnup.com.br](https://www.learnup.com.br)

---

<div align="center">
  <p>Transformando tempo de tela em aprendizado de qualidade! 🚀</p>
</div>

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
