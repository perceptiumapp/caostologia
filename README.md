# Caostologia

Plataforma web da Ordem Caostologia - Ordem de cunho iniciático que visa ao aprimoramento de seus membros em um conhecimento profundo para o despertar de suas faculdades mentais e espirituais.

## Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização utilitária
- **Zod** - Validação de schemas
- **Zustand** - Gerenciamento de estado global

## Instalação

```bash
# Instalar dependências
npm install

# Copiar variáveis de ambiente
cp .env.example .env.local

# Executar em modo desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000)

## Scripts Disponíveis

```bash
npm run dev      # Desenvolvimento
npm run build    # Build de produção
npm run start    # Executar build
npm run lint     # Verificar código
```

## Estrutura do Projeto

```
caostologia/
├── docs/                       # Documentação
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/                # API Routes
│   │   │   └── candidates/     # Endpoint de candidatura
│   │   ├── a-ordem/            # Página "A Ordem"
│   │   ├── candidatura/        # Página de candidatura
│   │   ├── contato/            # Página de contato
│   │   ├── demo/               # Demo de componentes
│   │   ├── filiacao/           # Formulário de filiação
│   │   ├── laboratorios/       # Página de laboratórios
│   │   ├── symphony/           # Página Symphony
│   │   ├── layout.tsx          # Layout raiz
│   │   └── page.tsx            # Página inicial
│   ├── components/             # Componentes React
│   │   ├── forms/              # Componentes de formulário
│   │   ├── layout/             # Header, Footer
│   │   └── ...                 # Componentes de UI
│   ├── lib/                    # Utilitários e API client
│   ├── schemas/                # Schemas de validação Zod
│   ├── store/                  # Estado global Zustand
│   └── styles/                 # Estilos globais
├── .env.example                # Variáveis de ambiente
├── package.json
├── tailwind.config.js
└── tsconfig.json
```

## Páginas

| Rota | Descrição |
|------|-----------|
| `/` | Página inicial |
| `/a-ordem` | Sobre a Ordem Caostologia |
| `/laboratorios` | Laboratórios de conhecimento |
| `/symphony` | Plataforma digital |
| `/filiacao` | Formulário de filiação |
| `/contato` | Formulário de contato |
| `/demo` | Demonstração de componentes |

## Componentes

### UI
- `ButtonPrimary` - Botão com variantes (default, outline)
- `InputText` - Input de texto com validação
- `Select` - Dropdown estilizado
- `StepIndicator` - Indicador de etapas

### Layout
- `Header` - Navegação principal
- `Footer` - Rodapé
- `Logo` - Logo da aplicação

## API

### POST `/api/candidates/submit`

Submete candidatura de filiação.

```json
{
  "dadosPessoais": {
    "nome": "João",
    "ultimoNome": "Silva",
    "email": "joao@example.com",
    "telefone": "+5511999999999",
    "cpf": "123.456.789-00",
    "dataNascimento": "1990-01-01",
    "endereco": "Rua Exemplo, 123",
    "cidade": "São Paulo",
    "estado": "SP",
    "cep": "01234-567"
  },
  "perguntas": {
    "dependentesMenores": "nao",
    "ordemTradicional": "nao",
    "disposicaoEstudar": "totalmente",
    "aceitaLGPD": true
  }
}
```

## Tema de Cores

| Cor | Hex | Classe |
|-----|-----|--------|
| Primary (Preto) | `#000000` | `bg-primary` |
| Secondary (Cinza) | `#1F1F1F` | `bg-secondary` |
| Accent (Dourado) | `#D4A017` | `bg-accent` |
| Text (Branco) | `#FFFFFF` | `text-text` |

## Tipografia

- **Display**: Playfair Display, Cinzel (títulos)
- **Body**: Inter, Poppins (texto)

## Licença

© 2025 CAOSTOLOGIA. Todos os direitos reservados.
