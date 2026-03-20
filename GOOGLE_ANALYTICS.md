# Google Analytics - Guia de Configuração

## 📊 Sobre o Google Analytics 4 (GA4)

O Google Analytics permite monitorar:
- Visitantes do site
- Páginas mais acessadas
- Origem do tráfego
- Conversões (formulários, pagamentos)
- Comportamento dos usuários

---

## 🔑 Configuração Atual

### ID da Propriedade

```
G-2QWDTV5V1W
```

**Dashboard:** https://analytics.google.com/

---

## 🚀 Como Foi Implementado

### 1. Componente GoogleAnalytics

**Arquivo:** `src/components/GoogleAnalytics.tsx`

```tsx
// Componente que carrega scripts do GA4
// Apenas carrega em produção (NODE_ENV=production)
// Usa Next.js Script para otimização
```

**Características:**
- ✅ Não carrega em desenvolvimento (evita poluir dados)
- ✅ Usa `strategy="afterInteractive"` para não bloquear página
- ✅ Configurado automaticamente via variável de ambiente

---

### 2. Integração no Layout

**Arquivo:** `src/app/layout.tsx`

O componente foi adicionado no `<head>` para carregar em todas as páginas.

---

### 3. Variável de Ambiente

**Configuração:**

```env
# Produção (.env)
NEXT_PUBLIC_GA_ID=G-2QWDTV5V1W

# Desenvolvimento (.env.local)
NEXT_PUBLIC_GA_ID=     # Vazio - não carrega GA
```

---

## 📊 Métricas Rastreadas

### Automáticas (GA4)

- **Pageviews** - Visualizações de página
- **Sessions** - Sessões de usuários
- **Users** - Usuários únicos
- **Engagement** - Tempo na página
- **Bounce Rate** - Taxa de rejeição
- **Traffic Source** - Origem do tráfego

---

### Eventos Personalizados (Futuro)

Para rastrear ações específicas, pode-se adicionar:

```typescript
// Exemplo: Rastrear envio de formulário
gtag('event', 'form_submit', {
  form_name: 'filiacao',
  value: 1
})

// Exemplo: Rastrear pagamento
gtag('event', 'purchase', {
  transaction_id: 'CAND-XXX',
  value: 497.00,
  currency: 'BRL',
  items: [{
    item_name: 'Taxa de Matrícula Iniciática',
    quantity: 1,
    price: 497.00
  }]
})
```

---

## 🎯 Conversões Importantes

Sugestões de eventos para rastrear:

1. **Formulário de Filiação**
   - Início do preenchimento
   - Conclusão do envio
   - Aprovação de candidatura

2. **Pagamentos**
   - Início do checkout
   - Conclusão do pagamento
   - Valor da transação

3. **Contato**
   - Envio de mensagem
   - Assunto da mensagem

4. **Navegação**
   - Páginas mais visitadas
   - Tempo em cada seção
   - Cliques em CTAs

---

## 📈 Relatórios Úteis

### Acesse: https://analytics.google.com/

**Relatórios Principais:**

1. **Tempo Real**
   - Usuários ativos agora
   - Páginas sendo visualizadas

2. **Aquisição**
   - De onde vêm os visitantes
   - Campanhas de marketing
   - Redes sociais

3. **Engajamento**
   - Páginas mais visitadas
   - Tempo médio na página
   - Taxa de rejeição

4. **Conversões**
   - Eventos personalizados
   - Objetivos alcançados

---

## 🔒 Privacidade e LGPD

### Conformidade

O Google Analytics está configurado para:
- ✅ Não coletar dados pessoais identificáveis
- ✅ Anonimização de IPs
- ✅ Cookies de análise apenas

### Política de Privacidade

Adicione ao site:

```
"Utilizamos Google Analytics para entender como nosso site é usado 
e melhorar a experiência dos visitantes. Os dados coletados são 
anônimos e não identificam usuários individualmente."
```

---

## 🛠️ Comandos Úteis

### Verificar se GA está carregando

No navegador (console do DevTools):

```javascript
// Verificar se gtag está disponível
typeof gtag
// Deve retornar: "function"

// Ver DataLayer
window.dataLayer
// Deve mostrar array com eventos
```

---

### Testar em produção

1. Acesse https://caostologia.com.br
2. Abra DevTools (F12)
3. Vá na aba "Network"
4. Filtre por "google-analytics" ou "gtag"
5. Deve aparecer requisição para `www.google-analytics.com`

---

## 📱 Google Tag Manager (Futuro)

Para gerenciamento mais avançado, considere migrar para GTM:

- Gerenciar múltiplas tags sem código
- A/B testing
- Pixels de remarketing
- Eventos personalizados via interface

---

## 🔧 Configurações Avançadas

### Excluir tráfego interno

No Google Analytics:
1. Admin → Data Streams → Configure tag settings
2. Show more → Define internal traffic
3. Adicionar IP do escritório/VPN

### E-commerce Enhanced

Para rastrear vendas com mais detalhes:

```typescript
gtag('event', 'purchase', {
  transaction_id: 'CAND-12345',
  value: 497.00,
  tax: 0,
  shipping: 0,
  currency: 'BRL',
  items: [{
    item_id: 'matricula_iniciatica',
    item_name: 'Taxa de Matrícula Iniciática',
    item_category: 'Iniciação',
    price: 497.00,
    quantity: 1
  }]
})
```

---

## 📞 Suporte

**Google Analytics:**
- Dashboard: https://analytics.google.com/
- Documentação: https://support.google.com/analytics
- Comunidade: https://www.en.advertisercommunity.com/

**Sistema Caostologia:**
- Email: contato@caostologia.com.br
