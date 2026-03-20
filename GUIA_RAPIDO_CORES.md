# Caostologia - Guia Rápido de Cores

## Como Mudar as Cores do Sistema

### Opção 1: Editar Variáveis CSS (Recomendado)

**Arquivo:** `src/styles/theme-variables.css`

```css
:root {
  /* Para mudar o dourado principal: */
  --color-gold-500: #SuaNovaCor;
  --color-gold-600: #SuaNovaCorEscura;
  
  /* Para mudar o background: */
  --bg-primary: #SuaCorDeFundo;
}
```

---

### Opção 2: Editar Tailwind Config

**Arquivo:** `tailwind.config.js`

```javascript
colors: {
  gold: {
    500: '#SuaNovaCor',  // Cor principal
    600: '#SuaCorEscura', // Hover/darker
  },
  sand: {
    200: '#SeuBackground',
  }
}
```

---

## Paleta Atual (Cores Hex)

### 🟡 Dourado (Principal)

```
#C9A227  ← Cor principal (botões, destaques)
#A68B1B  ← Escuro (hover, borders)
#876D15  ← Mais escuro (textos)
#F7DC6F  ← Claro (backgrounds)
```

### 🟤 Areia (Neutro)

```
#F5F0E6  ← Background principal do site
#FFFFFF  ← Cards e containers
#E8E0D0  ← Bordas e divisores
#4B5563  ← Textos principais
```

### 🔵 Ciano (Acento)

```
#4ECDC4  ← Cor secundária
#3BA99F  ← Escuro
```

---

## Estados de Cor

### ✅ Success (Aprovado)
```
#15803D  ← Verde escuro
```

### ❌ Error (Erro)
```
#B91C1C  ← Vermelho escuro
```

### ⚠️ Warning (Atenção)
```
#A16207  ← Amarelo escuro
```

### ℹ️ Info (Informação)
```
#1D4ED8  ← Azul
```

---

## Aplicações Rápidas

### Botão Dourado
```html
<button class="bg-gold-500 hover:bg-gold-600 text-white">
  Iniciar Jornada
</button>
```

### Card Branco
```html
<div class="bg-white border border-gold-300/40 rounded-xl p-8">
  Conteúdo
</div>
```

### Input
```html
<input class="bg-sand-200 border border-gold-300/50 rounded-lg" />
```

### Divisor com Hieróglifos
```html
<div class="flex items-center gap-4">
  <div class="h-px w-12 bg-gold-400/30"></div>
  <span class="text-gold-600">𓂀 𓃭 𓆣</span>
  <div class="h-px w-12 bg-gold-400/30"></div>
</div>
```

---

## Testes de Contraste

### Texto sobre Fundos

| Fundo | Texto Escuro OK? | Texto Claro OK? |
|-------|------------------|-----------------|
| `#FFFFFF` | ✅ `#4B5563` | ❌ |
| `#F5F0E6` | ✅ `#4B5563` | ❌ |
| `#C9A227` | ❌ | ✅ `#FFFFFF` |
| `#1F2937` | ❌ | ✅ `#FFFFFF` |

---

## Checklist de Mudança de Cores

Ao mudar a identidade visual:

- [ ] Atualizar `theme-variables.css`
- [ ] Atualizar `tailwind.config.js`
- [ ] Testar contraste de textos (WCAG 4.5:1)
- [ ] Verificar todos os botões
- [ ] Testar emails (HTML inline)
- [ ] Atualizar PDFs (`src/lib/pdf-generator.ts`)
- [ ] Verificar logo (ajustar filtros se necessário)
- [ ] Testar em mobile
- [ ] Build de produção
- [ ] Deploy
