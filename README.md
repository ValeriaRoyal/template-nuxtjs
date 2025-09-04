# 🚀 Nuxt Template Pro

Template Nuxt.js profissional com melhores práticas, ferramentas modernas e estrutura otimizada para produção.

## ✨ Características

- **Nuxt 3** - Framework Vue.js de última geração
- **TypeScript** - Tipagem estática para maior segurança
- **Tailwind CSS** - Framework CSS utilitário moderno
- **Pinia** - Gerenciamento de estado reativo
- **ESLint + Prettier** - Qualidade e formatação de código
- **Vitest** - Framework de testes rápido
- **Husky** - Git hooks para qualidade
- **Componentes reutilizáveis** - Sistema de design consistente

## 🛠️ Tecnologias

### Core
- Nuxt 3.12+
- Vue 3.4+
- TypeScript 5.5+

### Styling
- Tailwind CSS 3.4+
- PostCSS

### Qualidade
- ESLint 9+
- Prettier 3+
- Husky 9+
- Lint-staged

### Testes
- Vitest 2+
- @nuxt/test-utils

## 🚀 Início Rápido

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado)

### Instalação

```bash
# Clone o template
git clone <repo-url> meu-projeto
cd meu-projeto

# Instale as dependências
pnpm install

# Configure os git hooks
pnpm prepare

# Inicie o desenvolvimento
pnpm dev
```

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Servidor de desenvolvimento
pnpm build            # Build para produção
pnpm generate         # Gerar site estático
pnpm preview          # Visualizar build

# Qualidade
pnpm lint             # Verificar código
pnpm lint:fix         # Corrigir problemas
pnpm type-check       # Verificar tipos

# Testes
pnpm test             # Executar testes
pnpm test:ui          # Interface de testes
```

## 📁 Estrutura do Projeto

```
├── assets/           # Recursos estáticos (CSS, imagens)
├── components/       # Componentes Vue reutilizáveis
│   └── ui/          # Componentes de interface
├── composables/      # Funções compostas reutilizáveis
├── layouts/          # Layouts de página
├── middleware/       # Middleware de rota
├── pages/           # Páginas (roteamento automático)
├── plugins/         # Plugins Nuxt/Vue
├── public/          # Arquivos públicos estáticos
├── server/          # API server-side
│   └── api/        # Rotas da API
├── stores/          # Stores Pinia
├── types/           # Definições TypeScript
└── utils/           # Funções utilitárias
```

## 🎨 Sistema de Design

### Componentes Base
- `UiButton` - Botões com variantes
- `FeatureCard` - Cards de recursos
- `AppHeader` - Cabeçalho da aplicação
- `AppFooter` - Rodapé da aplicação

### Classes Utilitárias
```css
.btn          # Botão base
.btn-primary  # Botão primário
.btn-secondary # Botão secundário
.card         # Card base
```

## 🔧 Configuração

### Variáveis de Ambiente
```bash
# .env
NUXT_API_SECRET=your-secret-key
NUXT_PUBLIC_API_BASE=/api
```

### Tailwind CSS
Configuração personalizada em `tailwind.config.js` com:
- Cores personalizadas
- Fonte Inter
- Componentes utilitários

## 🧪 Testes

```bash
# Executar todos os testes
pnpm test

# Modo watch
pnpm test --watch

# Interface visual
pnpm test:ui
```

## 📦 Build e Deploy

### Build Estático
```bash
pnpm generate
```

### Build SSR
```bash
pnpm build
```

### Deploy
- Vercel: `vercel --prod`
- Netlify: `netlify deploy --prod`
- Docker: `docker build -t app .`

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'feat: adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

MIT License - veja o arquivo [LICENSE](LICENSE) para detalhes.
