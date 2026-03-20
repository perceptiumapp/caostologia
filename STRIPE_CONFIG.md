# Stripe - Guia de Configuração

## 🔑 Chaves do Stripe

### Ambientes

| Ambiente | Tipo de Chave | Pagamentos |
|----------|--------------|------------|
| **Desenvolvimento Local** | TEST (`pk_test_...`, `sk_test_...`) | Simulados (cartões de teste) |
| **Homologação** | TEST (`pk_test_...`, `sk_test_...`) | Simulados (cartões de teste) |
| **Produção** | LIVE (`pk_live_...`, `sk_live_...`) | **REAIS** (dinheiro real) |

---

## 📋 Chaves Disponíveis

### Chaves de TESTE (Development/Homolog)

```env
# Pública (frontend)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx

# Secreta (backend)
STRIPE_SECRET_KEY=sk_test_xxxxx
```

**Cartões de Teste:**
```
Número: 4242 4242 4242 4242
CVV: Qualquer 3 dígitos
Validade: Qualquer data futura
```

---

### Chaves de PRODUÇÃO (Production)

```env
# Pública (frontend)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx

# Secreta (backend)
STRIPE_SECRET_KEY=sk_live_xxxxx
```

⚠️ **ATENÇÃO:**
- Pagamentos com chaves LIVE são **REAIS**
- Dinheiro é cobrado e transferido
- Use apenas em produção
- Nunca exponha a chave secreta (sk_live_...)

---

## 🚀 Configuração por Ambiente

### 1. Desenvolvimento Local (.env.local)

```env
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Stripe TEST
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
```

---

### 2. Homologação (homolog.caostologia.com.br)

**Arquivo:** `/srv/stack/caostologia-homolog/app/.env`

```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://homolog.caostologia.com.br

# Stripe TEST (para testes sem cobranças reais)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx
```

**Teste de Pagamento:**
- Use cartão: `4242 4242 4242 4242`
- Nenhum dinheiro real é cobrado

---

### 3. Produção (caostologia.com.br) ⚠️

**Arquivo:** `/srv/stack/caostologia-prod/app/.env`

```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://caostologia.com.br

# Stripe LIVE - PAGAMENTOS REAIS
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx
```

⚠️ **ATENÇÃO - PRODUÇÃO:**
- Pagamentos são REAIS
- Dinheiro é transferido para sua conta
- Certifique-se de ativar sua conta Stripe
- Configure webhooks para produção
- Teste exaustivamente antes de liberar

---

## 🔗 Configurar Webhooks

### 1. Acessar Dashboard

https://dashboard.stripe.com/webhooks

### 2. Criar Endpoint

**Para Homologação:**
```
URL: https://homolog.caostologia.com.br/api/stripe/webhook
Eventos: checkout.session.completed, payment_intent.succeeded
```

**Para Produção:**
```
URL: https://caostologia.com.br/api/stripe/webhook
Eventos: checkout.session.completed, payment_intent.succeeded
```

### 3. Copiar Webhook Secret

Copie o `whsec_...` e adicione ao `.env`:

```env
STRIPE_WEBHOOK_SECRET=whsec_xxxxxxxxxxxxx
```

---

## ✅ Checklist de Configuração

### Desenvolvimento Local
- [ ] Chaves TEST configuradas em `.env.local`
- [ ] Testado com cartão 4242 4242 4242 4242
- [ ] Pagamentos aparecem no Dashboard TEST

### Homologação
- [ ] Chaves TEST configuradas em servidor
- [ ] URL do app: `https://homolog.caostologia.com.br`
- [ ] Webhook configurado (opcional)
- [ ] Testado checkout completo

### Produção ⚠️
- [ ] **Conta Stripe ativada e verificada**
- [ ] Chaves LIVE configuradas em servidor
- [ ] URL do app: `https://caostologia.com.br`
- [ ] Webhook configurado (obrigatório)
- [ ] Testado com pagamento real pequeno
- [ ] Política de reembolso configurada
- [ ] Impostos configurados (se aplicável)

---

## 🧪 Testar Pagamentos

### Modo TEST

**Cartões Aprovados:**
```
4242 4242 4242 4242 - Visa (sucesso)
5555 5555 5555 4444 - Mastercard (sucesso)
```

**Cartões Recusados (para testes):**
```
4000 0000 0000 0002 - Cartão recusado
4000 0000 0000 9995 - Fundos insuficientes
```

**Detalhes (qualquer valor):**
- CVV: Qualquer 3 dígitos
- Validade: Qualquer data futura
- CEP: Qualquer

---

### Modo LIVE (Produção)

Use apenas cartões reais e válidos.

**Verificações:**
1. Valor correto sendo cobrado
2. Email de confirmação enviado
3. Webhook recebido e processado
4. Status atualizado no sistema
5. Dados salvos no Supabase

---

## 💰 Valores Configurados

### Taxa de Matrícula Iniciática
```javascript
MATRICULA = {
  nome: 'Curso de Iniciação',
  preco: 497.00,
  descricao: 'Acesso aos 3 dias do primeiro curso'
}
```

### Mensalidade (apenas após aprovação)
```javascript
MENSALIDADE = {
  mensal: {
    preco: 197.00,
    intervalo: 'mês'
  },
  anual: {
    preco: 1970.00,  // 10 meses (2 grátis)
    intervalo: 'ano'
  }
}
```

---

## 🔐 Segurança

### Boas Práticas

✅ **Fazer:**
- Usar chaves TEST em desenvolvimento
- Usar chaves LIVE apenas em produção
- Nunca commitar chaves no Git
- Usar `.env` para configuração
- Configurar webhooks com HTTPS
- Validar eventos do webhook

❌ **Nunca:**
- Expor chave secreta (sk_...) no frontend
- Usar chaves LIVE em desenvolvimento
- Commitar `.env` no Git
- Hardcode de chaves no código
- Aceitar webhooks não assinados

---

## 📊 Monitoramento

### Dashboard Stripe

**Acesse:** https://dashboard.stripe.com

**Verificar:**
- Pagamentos processados
- Taxas e comissões
- Disputas e estornos
- Logs de eventos
- Webhooks recebidos

### Logs do Sistema

```bash
# Ver logs do container
docker logs -f caostologia_prod_app | grep -i stripe

# Ver pagamentos no Supabase
# Acessar: https://dozpqdgpdzrxftibcnbm.supabase.co
# Tabela: payments
```

---

## ❓ Troubleshooting

### Erro: "No such payment intent"
- Verifique se está usando chave do ambiente correto (TEST vs LIVE)

### Webhook não recebe eventos
- Verifique URL está acessível (HTTPS)
- Verifique eventos selecionados
- Teste com "Send test webhook"

### Pagamento aprovado mas não salva
- Verifique webhook secret
- Verifique logs do servidor
- Verifique tabela `payments` no Supabase

---

## 📞 Suporte

**Stripe:**
- Dashboard: https://dashboard.stripe.com
- Documentação: https://stripe.com/docs
- Suporte: https://support.stripe.com

**Sistema:**
- Email: contato@caostologia.com.br
