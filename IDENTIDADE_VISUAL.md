# Caostologia - Identidade Visual Completa

<div align="center">

**Manual de Identidade Visual e Brand Guidelines**

*Ordem Caostologia - Espiritualidade • Ciência • Filosofia*

---

**Versão 1.0** | Janeiro 2026

</div>

---

## Sumário

1. [Introdução](#introdução)
2. [Conceito Visual](#conceito-visual)
3. [Paleta de Cores](#paleta-de-cores)
4. [Tipografia](#tipografia)
5. [Logo e Símbolos](#logo-e-símbolos)
6. [Hieróglifos Egípcios](#hieróglifos-egípcios)
7. [Espaçamentos e Grid](#espaçamentos-e-grid)
8. [Componentes Visuais](#componentes-visuais)
9. [Efeitos e Animações](#efeitos-e-animações)
10. [Tom de Voz](#tom-de-voz)
11. [Aplicações Práticas](#aplicações-práticas)
12. [Guia de Uso](#guia-de-uso)

---

## 1. Introdução

### 1.1 Sobre o Caostologia

A Ordem Caostologia é uma organização dedicada ao estudo e prática dos princípios herméticos, unindo **espiritualidade**, **ciência** e **filosofia** em uma jornada de autoconhecimento e transformação.

### 1.2 Conceito da Identidade

A identidade visual do Caostologia é inspirada no **Egito antigo** com **toques futurísticos**, criando uma ponte entre a sabedoria ancestral e a evolução consciencial moderna. 

**Pilares Visuais:**
- **Elegância Clássica** - Referências ao Egito faraônico
- **Sofisticação Moderna** - Design limpo e contemporâneo
- **Misticismo Acessível** - Elementos esotéricos sem exageros
- **Clareza e Legibilidade** - Informação organizada e hierarquizada

---

## 2. Conceito Visual

### 2.1 Inspiração

**Egito Antigo + Futurismo**

A identidade visual combina:
- **Ouro dos Faraós** - Dourado como cor primária
- **Céu do Nilo** - Ciano/azul como cor secundária
- **Areia do Deserto** - Tons neutros e terrosos
- **Noite do Templo** - Fundos escuros e profundos

### 2.2 Atributos da Marca

| Atributo | Descrição |
|----------|-----------|
| **Misterioso** | Evoca curiosidade e descoberta |
| **Elegante** | Refinado, nunca vulgar |
| **Acolhedor** | Convida à jornada sem intimidar |
| **Profundo** | Transmite seriedade e conhecimento |
| **Atemporal** | Clássico, mas nunca ultrapassado |

### 2.3 Personalidade Visual

- **70%** Clássico/Tradicional
- **20%** Moderno/Futurístico
- **10%** Místico/Esotérico

---

## 3. Paleta de Cores

### 3.1 Cores Primárias

#### **Dourado (Gold)** - Cor Principal
Simboliza sabedoria, iluminação e o ouro dos faraós.

```css
/* Escala Completa */
--gold-50:  #FEF9E7  /* Backgrounds claros */
--gold-100: #FCF3CF
--gold-200: #F9E79F
--gold-300: #F7DC6F
--gold-400: #E8C547
--gold-500: #C9A227  ★ COR PRINCIPAL
--gold-600: #A68B1B
--gold-700: #876D15
--gold-800: #6B5610
--gold-900: #4D3E0B
--gold-950: #2F2607  /* Textos escuros */
```

**Uso:**
- Elementos de destaque (CTAs, títulos, ícones)
- Bordas e divisores
- Estados hover e active
- Símbolos e hieróglifos

---

#### **Areia (Sand)** - Cores Neutras
Base para fundos e elementos de suporte.

```css
/* Escala Completa */
--sand-50:  #FDFCFA  /* Branco levemente creme */
--sand-100: #FDF8F0
--sand-200: #F5F0E6  ★ BACKGROUND PRINCIPAL
--sand-300: #E8E0D0
--sand-400: #D4C9B8
--sand-500: #BFB09A
--sand-600: #A6957C
--sand-700: #8C7A5E
--sand-800: #725F44
--sand-900: #58462E
--sand-950: #3E301F
```

**Uso:**
- Background primário: `#F5F0E6` (sand-200)
- Cards e containers: `#FFFFFF` com borda sand-300
- Textos secundários: sand-600 a sand-800

---

### 3.2 Cores Secundárias

#### **Ciano (Cyan)** - Acento Futurístico
Toque de modernidade e tecnologia.

```css
/* Escala Completa */
--cyan-50:  #E8FAF9
--cyan-100: #D1F5F3
--cyan-200: #A3EBE7
--cyan-300: #7EDCD6
--cyan-400: #4ECDC4  ★ COR SECUNDÁRIA
--cyan-500: #3BA99F
--cyan-600: #2E867D
--cyan-700: #23665F
--cyan-800: #184543
--cyan-900: #0D2524
--cyan-950: #061312
```

**Uso:**
- Destaques específicos (ex: "Dia 2" na iniciação)
- Links alternativos
- Estados de informação
- Efeitos visuais pontuais

---

### 3.3 Cores de Texto

#### **Textos sobre Fundo Claro**

```css
/* Hierarquia de Textos */
--text-dark:    #1F2937  /* Títulos principais */
--text-body:    #4B5563  /* Corpo de texto */
--text-light:   #6B7280  /* Textos secundários */
--text-subtle:  #9CA3AF  /* Legendas e hints */
```

#### **Textos sobre Fundo Escuro**

```css
--text-white:   #FFFFFF  /* Títulos em hero */
--text-light:   #F3F4F6  /* Corpo sobre escuro */
--text-muted:   #D1D5DB  /* Secundários sobre escuro */
```

---

### 3.4 Cores de Estado

```css
/* Estados de Feedback */
--success: #15803D  /* Verde - Aprovado */
--error:   #B91C1C  /* Vermelho - Erro */
--warning: #A16207  /* Amarelo escuro - Atenção */
--info:    #1D4ED8  /* Azul - Informação */
```

**Aplicação:**
- Success: Status "aprovado", confirmações
- Error: Erros de validação, alertas
- Warning: Avisos, pendências
- Info: Dicas, informações adicionais

---

### 3.5 Gradientes

#### **Gradiente Dourado (Primário)**
```css
background: linear-gradient(135deg, #C9A227 0%, #A68B1B 100%);
```
**Uso:** Botões primários, headers de destaque

#### **Gradiente Ciano**
```css
background: linear-gradient(135deg, #4ECDC4 0%, #3BA99F 100%);
```
**Uso:** Elementos secundários, estados hover

#### **Gradiente Misto (Especial)**
```css
background: linear-gradient(135deg, #C9A227 0%, #4ECDC4 50%, #C9A227 100%);
```
**Uso:** Divisores, efeitos decorativos

---

## 4. Tipografia

### 4.1 Famílias Tipográficas

#### **Família Display** - Títulos e Destaques
```css
font-family: 'Cinzel', 'Playfair Display', 'Cormorant Garamond', serif;
```

**Características:**
- Serifas clássicas
- Elegante e sofisticada
- Uso: Títulos principais, logotipo, CTAs importantes

**Aplicação:**
- H1, H2, Hero titles
- Nome da ordem "CAOSTOLOGIA"
- Títulos de seções principais

---

#### **Família Serif** - Textos Longos
```css
font-family: 'Playfair Display', 'Cormorant Garamond', 'Georgia', serif;
```

**Características:**
- Legível em textos longos
- Tom clássico e erudito
- Uso: Parágrafos, descrições, conteúdo

---

#### **Família Sans-Serif** - Interface
```css
font-family: 'Inter', 'Poppins', system-ui, sans-serif;
```

**Características:**
- Moderna e clean
- Ótima legibilidade em telas
- Uso: Formulários, botões, labels, UI

---

### 4.2 Escala Tipográfica

| Tamanho | Rem | Px | Line Height | Uso |
|---------|-----|----|----|-----|
| **xs** | 0.75rem | 12px | 1rem | Legendas, hints |
| **sm** | 0.875rem | 14px | 1.25rem | Textos secundários |
| **base** | 1rem | 16px | 1.5rem | Corpo de texto |
| **lg** | 1.125rem | 18px | 1.75rem | Leads, destaques |
| **xl** | 1.25rem | 20px | 1.75rem | Subtítulos |
| **2xl** | 1.5rem | 24px | 2rem | H3 |
| **3xl** | 1.875rem | 30px | 2.25rem | H2 |
| **4xl** | 2.25rem | 36px | 2.5rem | H1 secundário |
| **5xl** | 3rem | 48px | 1.15 | H1 principal |
| **6xl** | 3.75rem | 60px | 1.1 | Hero titles |
| **7xl** | 4.5rem | 72px | 1.05 | Extra grandes |

---

### 4.3 Pesos Tipográficos

```css
/* Hierarquia de Pesos */
font-weight: 300;  /* Light - Subtextos delicados */
font-weight: 400;  /* Regular - Corpo padrão */
font-weight: 500;  /* Medium - Destaques leves */
font-weight: 600;  /* Semi-bold - Subtítulos */
font-weight: 700;  /* Bold - Títulos e CTAs */
font-weight: 800;  /* Extra-bold - Títulos hero */
```

---

### 4.4 Hierarquia de Textos

#### **Título Hero (H1 Principal)**
```css
font-family: 'Cinzel', serif;
font-size: 3rem;        /* 48px - mobile */
font-size: 4.5rem;      /* 72px - desktop */
font-weight: 700;
letter-spacing: 0.02em;
color: #1F2937;
```

#### **Título de Seção (H2)**
```css
font-family: 'Playfair Display', serif;
font-size: 1.875rem;    /* 30px - mobile */
font-size: 3rem;        /* 48px - desktop */
font-weight: 600;
color: #1F2937;
```

#### **Subtítulo (H3)**
```css
font-family: 'Playfair Display', serif;
font-size: 1.5rem;      /* 24px */
font-weight: 600;
color: #4B5563;
```

#### **Corpo de Texto**
```css
font-family: 'Inter', sans-serif;
font-size: 1rem;        /* 16px */
font-weight: 400;
line-height: 1.75;
color: #4B5563;
```

#### **Texto Pequeno**
```css
font-family: 'Inter', sans-serif;
font-size: 0.875rem;    /* 14px */
font-weight: 400;
color: #6B7280;
```

---

## 5. Logo e Símbolos

### 5.1 Logotipo

**Estrutura:**
- **Símbolo** (à esquerda) + **Wordmark** (à direita)
- Proporção: 1:3 (símbolo:texto)

**Versões:**
1. **Horizontal** - Uso padrão
2. **Vertical** - Aplicações especiais
3. **Símbolo isolado** - Favicon, ícone app
4. **Wordmark isolado** - Headers, footers

**Arquivos:**
```
/public/images/shared/
  ├── logo.png           (Full - Horizontal)
  ├── logo-vertical.png  (Vertical)
  ├── simbolo-gold.png   (Símbolo dourado)
  └── simbolo-white.png  (Símbolo branco)
```

---

### 5.2 Área de Proteção

**Espaço Mínimo:**
- Manter área livre = 1x altura do símbolo
- Em todas as direções (topo, base, laterais)

**Tamanho Mínimo:**
- Digital: 120px de largura
- Impresso: 30mm de largura

---

### 5.3 Usos Corretos e Incorretos

#### ✅ **Permitido:**
- Logo sobre fundo claro (sand-50 a sand-300)
- Logo sobre fundo escuro (dark-500 a dark-900)
- Versão dourada sobre fundos neutros
- Versão branca sobre fundos escuros

#### ❌ **Proibido:**
- Rotacionar o logo
- Alterar proporções (esticar/comprimir)
- Mudar cores fora do padrão
- Aplicar efeitos (sombra, 3D, etc)
- Logo sobre imagens sem contraste

---

### 5.4 Variações de Cor

```css
/* Logo Padrão - Dourado */
filter: brightness(75%) contrast(125%) saturate(150%);

/* Logo Escuro - Para fundos claros */
filter: brightness(50%);

/* Logo Claro - Para fundos escuros */
filter: brightness(0) invert(1);
```

---

## 6. Hieróglifos Egípcios

### 6.1 Hieróglifos Utilizados

Os hieróglifos são elementos decorativos que reforçam a identidade egípcia.

#### **Principais Símbolos**

| Símbolo | Unicode | Significado | Uso |
|---------|---------|-------------|-----|
| 𓂀 | U+13080 | Ankh - Vida | Divisores, ícones gerais |
| 𓃭 | U+130ED | Leão - Força | Destaques, coragem |
| 𓆣 | U+131A3 | Escaravelho - Transformação | Jornadas, mudanças |
| 𓅃 | U+13143 | Íbis - Sabedoria | Conhecimento, estudos |
| 𓆙 | U+13199 | Abelha - Trabalho | Dedicação, esforço |

---

### 6.2 Aplicações

#### **Divisores**
```html
<div class="divider">
  <span class="text-gold-600">𓂀 𓃭 𓆣</span>
</div>
```

#### **Badges/Tags**
```html
<span class="badge">
  𓂀 Iniciação Hermética
</span>
```

#### **Ícones de Seção**
```html
<h3>
  <span class="text-lg">𓆣</span>
  O que está incluso:
</h3>
```

---

### 6.3 Regras de Uso

✅ **Fazer:**
- Usar em espaçamentos apropriados
- Tamanho proporcional ao contexto
- Cores gold ou cyan
- Máximo 3 símbolos juntos

❌ **Evitar:**
- Uso excessivo
- Tamanhos muito pequenos (< 12px)
- Cores vibrantes ou neon
- Símbolos sem sentido contextual

---

## 7. Espaçamentos e Grid

### 7.1 Sistema de Espaçamento

**Escala Base: 4px**

```css
/* Escala de Espaçamento (Tailwind) */
1  = 0.25rem = 4px
2  = 0.5rem  = 8px
3  = 0.75rem = 12px
4  = 1rem    = 16px   ★ Base
6  = 1.5rem  = 24px
8  = 2rem    = 32px
12 = 3rem    = 48px
16 = 4rem    = 64px
20 = 5rem    = 80px
24 = 6rem    = 96px
```

---

### 7.2 Margens e Paddings

| Uso | Espaçamento |
|-----|-------------|
| Entre elementos inline | 8px (2) |
| Entre parágrafos | 16px (4) |
| Entre blocos de conteúdo | 24px (6) |
| Entre seções | 48px (12) |
| Padding de containers | 16-32px (4-8) |
| Padding de cards | 24-32px (6-8) |

---

### 7.3 Grid System

**Breakpoints:**

```css
sm:  640px   /* Mobile landscape */
md:  768px   /* Tablet */
lg:  1024px  /* Desktop */
xl:  1280px  /* Large desktop */
2xl: 1536px  /* Extra large */
```

**Container Max-Width:**
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px

**Container Padding:**
- Mobile: 16px (1rem)
- Tablet: 24px (1.5rem)
- Desktop: 32px (2rem)

---

### 7.4 Alinhamento

**Alinhamento Horizontal:**
- **Conteúdo Principal:** Centralizado
- **Formulários:** Max-width 512px (lg), centralizado
- **Textos:** Alinhados à esquerda
- **Títulos:** Centralizados em hero, esquerda em seções

**Alinhamento com Header:**
- Logo e conteúdo alinhados à mesma margem
- Elementos de página respeitam margem do logo
- Ícones sociais servem como guia direito

---

## 8. Componentes Visuais

### 8.1 Botões

#### **Botão Primário (CTA Principal)**

```css
/* Estilo */
background: linear-gradient(135deg, #C9A227 0%, #A68B1B 100%);
color: #FFFFFF;
padding: 16px 32px;
border-radius: 8px;
font-weight: 600;
box-shadow: 0 4px 12px rgba(201, 162, 39, 0.25);

/* Hover */
background: linear-gradient(135deg, #A68B1B 0%, #876D15 100%);
box-shadow: 0 6px 20px rgba(201, 162, 39, 0.35);
transform: translateY(-2px);
```

**Uso:** Ações principais (enviar formulário, iniciar jornada, etc)

---

#### **Botão Secundário**

```css
background: transparent;
color: #C9A227;
border: 2px solid #C9A227;
padding: 16px 32px;
border-radius: 8px;
font-weight: 600;

/* Hover */
background: #C9A227;
color: #FFFFFF;
```

**Uso:** Ações secundárias (voltar, cancelar, etc)

---

#### **Botão Terciário (Link)**

```css
background: transparent;
color: #C9A227;
text-decoration: underline;
font-weight: 500;

/* Hover */
color: #A68B1B;
```

**Uso:** Navegação, links auxiliares

---

### 8.2 Cards

#### **Card Padrão**

```css
background: #FFFFFF;
border: 1px solid rgba(201, 162, 39, 0.2);
border-radius: 12px;
padding: 32px;
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

/* Hover */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
transform: translateY(-4px);
transition: all 0.3s ease;
```

---

#### **Card com Badge**

```css
/* Card */
position: relative;
padding-top: 48px;

/* Badge */
position: absolute;
top: 0;
left: 50%;
transform: translateX(-50%);
background: linear-gradient(135deg, #C9A227 0%, #A68B1B 100%);
color: #FFFFFF;
padding: 8px 24px;
border-radius: 0 0 8px 8px;
font-size: 12px;
font-weight: 700;
```

---

### 8.3 Inputs e Forms

#### **Input Text/Email**

```css
background: #F5F0E8;
border: 1px solid rgba(201, 162, 39, 0.3);
border-radius: 8px;
padding: 12px 16px;
color: #1F2937;
font-size: 16px;

/* Focus */
outline: none;
border-color: #C9A227;
box-shadow: 0 0 0 3px rgba(201, 162, 39, 0.1);
```

---

#### **Select/Dropdown**

```css
/* Mesmo estilo do input + */
appearance: none;
background-image: url('data:image/svg+xml,...');
padding-right: 40px;
```

---

#### **Checkbox/Radio**

```css
accent-color: #C9A227;
width: 20px;
height: 20px;
cursor: pointer;
```

---

#### **Label**

```css
color: #4B5563;
font-size: 14px;
font-weight: 600;
margin-bottom: 8px;
display: block;
```

---

### 8.4 Mensagens de Estado

#### **Success**

```css
background: #F0FDF4;
border: 1px solid #15803D;
color: #15803D;
padding: 16px;
border-radius: 8px;
```

#### **Error**

```css
background: #FEF2F2;
border: 1px solid #B91C1C;
color: #B91C1C;
padding: 16px;
border-radius: 8px;
```

#### **Warning**

```css
background: #FFFBEB;
border: 1px solid #A16207;
color: #A16207;
padding: 16px;
border-radius: 8px;
```

#### **Info**

```css
background: #EFF6FF;
border: 1px solid #1D4ED8;
color: #1D4ED8;
padding: 16px;
border-radius: 8px;
```

---

### 8.5 Divisores

#### **Divisor com Hieróglifos**

```html
<div class="flex items-center justify-center gap-4 my-8">
  <div class="h-px w-12 bg-gold-400/30"></div>
  <span class="text-gold-600 text-sm">𓂀 𓃭 𓆣</span>
  <div class="h-px w-12 bg-gold-400/30"></div>
</div>
```

#### **Divisor Simples**

```css
border-top: 1px solid rgba(201, 162, 39, 0.2);
margin: 32px 0;
```

---

## 9. Efeitos e Animações

### 9.1 Sombras (Box Shadow)

```css
/* Sombra Dourada */
box-shadow: 0 4px 20px rgba(201, 162, 39, 0.15);      /* Normal */
box-shadow: 0 10px 40px -3px rgba(201, 162, 39, 0.2); /* Large */
box-shadow: 0 0 30px rgba(201, 162, 39, 0.3);          /* Glow */

/* Sombra Padrão */
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);           /* Leve */
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);           /* Média */
box-shadow: 0 20px 60px -15px rgba(0, 0, 0, 0.3);     /* Forte */
```

---

### 9.2 Transições

```css
/* Transição Padrão */
transition: all 0.3s ease;

/* Transições Específicas */
transition: transform 0.3s ease, box-shadow 0.3s ease;

/* Bounce (Elástico) */
transition: transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

---

### 9.3 Animações

#### **Fade In**
```css
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
animation: fadeIn 0.5s ease-out;
```

#### **Slide Up**
```css
@keyframes slideUp {
  from {
    transform: translateY(20px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
animation: slideUp 0.5s ease-out;
```

#### **Glow Pulse (Brilho Pulsante)**
```css
@keyframes glowPulse {
  0%, 100% { box-shadow: 0 0 20px rgba(201, 162, 39, 0.2); }
  50% { box-shadow: 0 0 40px rgba(201, 162, 39, 0.4); }
}
animation: glowPulse 3s ease-in-out infinite;
```

#### **Float (Flutuação)**
```css
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
animation: float 3s ease-in-out infinite;
```

---

### 9.4 Hover States

#### **Cards**
```css
/* Normal */
transform: translateY(0);
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);

/* Hover */
transform: translateY(-4px);
box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
```

#### **Botões**
```css
/* Normal */
transform: scale(1);

/* Hover */
transform: scale(1.02) translateY(-2px);
```

#### **Links**
```css
/* Normal */
color: #C9A227;
text-decoration: none;

/* Hover */
color: #A68B1B;
text-decoration: underline;
```

---

## 10. Tom de Voz

### 10.1 Características

| Atributo | Descrição |
|----------|-----------|
| **Formal, mas acolhedor** | Sério sem ser distante |
| **Sábio, mas acessível** | Conhecimento sem pedantismo |
| **Inspirador** | Motiva a jornada interna |
| **Respeitoso** | Valoriza a busca de cada um |
| **Claro** | Comunica sem mistificação excessiva |

---

### 10.2 Vocabulário

#### **Palavras-chave da Marca**

✅ **Usar:**
- Jornada (não "curso")
- Iniciação (não "treinamento")
- Despertar, transformação, consciência
- Sabedoria, conhecimento ancestral
- Fraternidade, ordem, círculo
- Mistérios, princípios, leis herméticas

❌ **Evitar:**
- Termos muito comerciais (produto, oferta, promoção)
- Jargão New Age exagerado
- Linguagem médica/científica fria
- Termos religiosos dogmáticos

---

### 10.3 Exemplos de Textos

#### **Call-to-Action (Bons)**
- ✅ "Iniciar Jornada"
- ✅ "Descubra seu caminho"
- ✅ "Junte-se à Ordem"
- ✅ "Despertar Consciência"

#### **Call-to-Action (Evitar)**
- ❌ "Compre agora"
- ❌ "Não perca"
- ❌ "Oferta limitada"

---

#### **Títulos (Bons)**
- ✅ "O Caminho da Iniciação"
- ✅ "Bem-vindo(a) à Jornada"
- ✅ "Desvende os Mistérios"

#### **Títulos (Evitar)**
- ❌ "Aprenda rápido"
- ❌ "Curso completo"
- ❌ "Método revolucionário"

---

### 10.4 Tom por Contexto

#### **Hero/Landing**
- Inspirador e convidativo
- "Você está preparado para uma nova consciência?"

#### **Formulários**
- Claro e direto
- "Preencha os dados abaixo para iniciar sua jornada"

#### **Emails**
- Caloroso e respeitoso
- "Estamos honrados em recebê-lo(a) em nossa fraternidade"

#### **Admin/Sistema**
- Profissional e eficiente
- "Entrevista aprovada com sucesso"

---

## 11. Aplicações Práticas

### 11.1 Hero Banner

```html
<section class="hero">
  <!-- Background: Imagem com overlay escuro -->
  <div class="background">
    <img src="hero.jpg" alt="Hero" />
    <div class="overlay"></div> <!-- gradient escuro -->
  </div>
  
  <!-- Conteúdo -->
  <div class="content text-center">
    <!-- Logo/Símbolo -->
    <img src="simbolo-gold.png" width="80" />
    
    <!-- Hieróglifos decorativos -->
    <div class="hieroglyphs">
      <span>𓂀 𓃭 𓆣</span>
    </div>
    
    <!-- Título -->
    <h1 class="font-display text-white text-6xl">
      CAOSTOLOGIA
    </h1>
    
    <!-- Tagline -->
    <p class="text-white text-xl">
      Você está preparado para uma nova consciência?
    </p>
    
    <!-- CTA -->
    <button class="btn-primary">
      Iniciar Jornada
    </button>
  </div>
</section>
```

**Specs:**
- Altura mínima: 85vh
- Background: Imagem escura com gradient overlay
- Texto branco com text-shadow para legibilidade
- CTA dourado em destaque

---

### 11.2 Cards de Produto/Serviço

```html
<div class="card">
  <!-- Badge superior (opcional) -->
  <div class="badge">
    𓂀 Iniciação Hermética
  </div>
  
  <!-- Header com gradient -->
  <div class="card-header bg-gradient-gold">
    <h3>Taxa de Matrícula Iniciática</h3>
    <p>Acesso ao curso de iniciação</p>
  </div>
  
  <!-- Preço -->
  <div class="price">
    <span class="currency">R$</span>
    <span class="value">497,00</span>
  </div>
  
  <!-- Lista de benefícios -->
  <ul class="benefits">
    <li>✓ Acesso ao curso (3 dias)</li>
    <li>✓ Material didático</li>
    <li>✓ Certificado</li>
  </ul>
  
  <!-- CTA -->
  <button class="btn-primary w-full">
    Iniciar Jornada
  </button>
</div>
```

---

### 11.3 Formulários

```html
<form class="form max-w-lg mx-auto">
  <!-- Título -->
  <h2 class="font-display text-gold-700 mb-6">
    Formulário de Filiação
  </h2>
  
  <!-- Campo -->
  <div class="form-group">
    <label for="nome">Nome Completo</label>
    <input
      type="text"
      id="nome"
      class="form-input"
      placeholder="Digite seu nome"
    />
  </div>
  
  <!-- Checkbox LGPD -->
  <div class="form-check">
    <input type="checkbox" id="lgpd" />
    <label for="lgpd">
      Li e concordo com a
      <a href="/politica-privacidade">Política de Privacidade</a>
    </label>
  </div>
  
  <!-- Submit -->
  <button type="submit" class="btn-primary w-full">
    Enviar Formulário
  </button>
</form>
```

---

### 11.4 Emails

#### **Estrutura HTML**

```html
<table style="max-width: 600px; background: #F5F0E8;">
  <!-- Header Dourado -->
  <tr>
    <td style="background: linear-gradient(135deg, #C9A227 0%, #A68B1B 100%); padding: 40px; text-align: center;">
      <img src="logo-white.png" width="200" />
      <h1 style="color: #FFFFFF; font-family: 'Cinzel', serif;">
        Bem-vindo(a) à Ordem Caostologia
      </h1>
    </td>
  </tr>
  
  <!-- Conteúdo -->
  <tr>
    <td style="padding: 40px; background: #FFFFFF;">
      <p style="font-family: 'Inter', sans-serif; color: #4B5563;">
        Olá, [Nome],
      </p>
      <p>...</p>
    </td>
  </tr>
  
  <!-- Footer -->
  <tr>
    <td style="padding: 20px; background: #F5F0E8; text-align: center;">
      <p style="color: #6B7280; font-size: 12px;">
        © 2026 Ordem Caostologia
      </p>
    </td>
  </tr>
</table>
```

**Cores de Email:**
- Header: Gradiente dourado
- Body: Branco (#FFFFFF)
- Footer: Sand-200 (#F5F0E8)
- Textos: Gray-600 (#4B5563)

---

## 12. Guia de Uso

### 12.1 Checklist de Design

Ao criar novos layouts, verificar:

- [ ] **Cores:** Apenas paleta oficial (gold, sand, cyan)
- [ ] **Tipografia:** Famílias corretas (Cinzel, Inter, Playfair)
- [ ] **Espaçamento:** Múltiplos de 4px
- [ ] **Contraste:** Mínimo 4.5:1 para textos
- [ ] **Logo:** Área de proteção respeitada
- [ ] **Hieróglifos:** Máximo 3 por divisor
- [ ] **Botões:** Estados hover/focus definidos
- [ ] **Responsivo:** Testado em mobile, tablet, desktop
- [ ] **LGPD:** Consentimento explícito em formulários
- [ ] **Acessibilidade:** Alt text, labels, ARIA

---

### 12.2 Ferramentas Recomendadas

#### **Design**
- Figma/Adobe XD - Mockups e protótipos
- Adobe Illustrator - Vetorização de logo
- Adobe Photoshop - Edição de imagens

#### **Desenvolvimento**
- Tailwind CSS - Framework de estilo
- Next.js - Framework React
- Vercel/Netlify - Deploy

#### **Tipografia**
- Google Fonts - Cinzel, Playfair Display, Inter
- Adobe Fonts - Alternativas premium

#### **Ícones**
- Unicode Hieroglyphs - Símbolos egípcios
- Heroicons - Ícones de interface

---

### 12.3 Responsividade

#### **Breakpoints**

| Dispositivo | Largura | Layout |
|-------------|---------|--------|
| Mobile | < 640px | 1 coluna |
| Tablet | 640-1024px | 2 colunas |
| Desktop | > 1024px | 3-4 colunas |

#### **Ajustes Responsivos**

**Tipografia:**
```css
/* Mobile */
h1 { font-size: 2.5rem; }

/* Desktop */
@media (min-width: 1024px) {
  h1 { font-size: 4.5rem; }
}
```

**Espaçamento:**
```css
/* Mobile */
section { padding: 40px 16px; }

/* Desktop */
@media (min-width: 1024px) {
  section { padding: 80px 32px; }
}
```

**Grid:**
```css
/* Mobile */
.grid { grid-template-columns: 1fr; }

/* Tablet */
@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
```

---

### 12.4 Acessibilidade (WCAG 2.1)

#### **Contraste de Cores**

✅ **Aprovado (4.5:1 ou superior):**
- Gold-700 (#876D15) sobre branco
- Gray-700 (#4B5563) sobre branco
- Branco sobre Gold-600 (#A68B1B)

❌ **Evitar:**
- Gold-300 sobre branco (contraste insuficiente)
- Gray-300 sobre branco

#### **Navegação por Teclado**

```css
/* Focus visível */
*:focus {
  outline: 2px solid #C9A227;
  outline-offset: 2px;
}

/* Skip links */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #C9A227;
  color: white;
  padding: 8px;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

#### **ARIA Labels**

```html
<!-- Botões com ícones -->
<button aria-label="Fechar modal">
  <svg>...</svg>
</button>

<!-- Navegação -->
<nav aria-label="Navegação principal">
  ...
</nav>

<!-- Formulários -->
<input
  type="email"
  aria-required="true"
  aria-describedby="email-hint"
/>
<span id="email-hint">Digite um email válido</span>
```

---

### 12.5 Performance

#### **Imagens**

- **Formato:** WebP com fallback JPG/PNG
- **Compressão:** 80-85% qualidade
- **Lazy Loading:** Ativado para imagens abaixo do fold
- **Dimensões:** Servir tamanho adequado ao viewport

```html
<img
  src="hero.webp"
  srcset="hero-sm.webp 640w, hero-md.webp 1024w, hero-lg.webp 1920w"
  sizes="100vw"
  alt="Descrição"
  loading="lazy"
/>
```

#### **Fontes**

```css
/* Preload fontes críticas */
<link rel="preload" href="/fonts/Cinzel-Bold.woff2" as="font" type="font/woff2" crossorigin>

/* Font display */
@font-face {
  font-family: 'Cinzel';
  font-display: swap; /* Evita FOIT */
  src: url('/fonts/Cinzel-Bold.woff2') format('woff2');
}
```

---

## 13. Recursos Adicionais

### 13.1 Arquivos de Design

```
/design/
  ├── logo/
  │   ├── caostologia-logo-full.svg
  │   ├── caostologia-logo-symbol.svg
  │   └── caostologia-wordmark.svg
  ├── brand-colors.ase           (Adobe Swatch)
  ├── typography-guide.pdf
  └── ui-kit.fig                 (Figma)
```

### 13.2 Código de Referência

- **Tailwind Config:** `/tailwind.config.js`
- **CSS Global:** `/src/styles/globals.css`
- **Componentes:** `/src/components/`
- **Variáveis CSS:** `:root` em globals.css

### 13.3 Contato

Para dúvidas sobre a identidade visual:
- **Email:** design@caostologia.com.br
- **Documentação:** [link interno]

---

## 14. Changelog

| Versão | Data | Alterações |
|--------|------|------------|
| 1.0 | Jan 2026 | Lançamento inicial do manual |

---

<div align="center">

**FIM DO MANUAL**

---

*Este documento é propriedade da Ordem Caostologia e deve ser utilizado exclusivamente para fins oficiais da organização.*

**© 2026 Ordem Caostologia - Todos os direitos reservados**

</div>
