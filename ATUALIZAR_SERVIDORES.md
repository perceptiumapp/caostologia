# Guia de Atualização - Homologação e Produção

## 📋 Índice
1. [Atualizar Homologação](#1-atualizar-homologação)
2. [Atualizar Produção](#2-atualizar-produção)
3. [Verificações Pós-Deploy](#3-verificações-pós-deploy)
4. [Rollback (se necessário)](#4-rollback-se-necessário)

---

## 1. Atualizar Homologação

### Servidor: `homolog.caostologia.com.br`

```bash
# ============================================
# PASSO 1: Conectar ao servidor
# ============================================
ssh root@seu-servidor

# ============================================
# PASSO 2: Ir para pasta do projeto
# ============================================
cd /srv/stack/caostologia-homolog/app

# ============================================
# PASSO 3: Fazer backup do .env atual
# ============================================
cp .env .env.backup-$(date +%Y%m%d-%H%M%S)

# ============================================
# PASSO 4: Parar o container
# ============================================
docker compose down

# ============================================
# PASSO 5: Atualizar código
# ============================================
git fetch origin packeges
git reset --hard origin/packeges

# Verificar último commit
git log --oneline -3

# ============================================
# PASSO 6: Configurar variáveis de ambiente
# ============================================
nano .env

# Cole ou verifique estas variáveis:
# -----------------------------------------------
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://homolog.caostologia.com.br

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://dozpqdgpdzrxftibcnbm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvenBxZGdwZHpyeGZ0aWJjbmJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MjI5ODAsImV4cCI6MjA4NTM5ODk4MH0.PzaJMujWQuyA7CczIWmXZCtTTdqWWlzWVIy5aqUnC5k
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvenBxZGdwZHpyeGZ0aWJjbmJtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTgyMjk4MCwiZXhwIjoyMDg1Mzk4OTgwfQ.jrP5M-oT3XtlgMHgqnfCk8zRB1qnmkeeikVp_6N2sVQ

# SMTP
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_USER=contato@caostologia.com.br
SMTP_PASS=sua_senha_smtp
EMAIL_FROM=contato@caostologia.com.br
EMAIL_TO=contato@caostologia.com.br

# Stripe TEST (homologação usa modo teste)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
STRIPE_SECRET_KEY=sk_test_xxxxx

# Google Analytics (opcional em homologação)
# Deixe vazio ou use o mesmo ID da produção
NEXT_PUBLIC_GA_ID=
# -----------------------------------------------

# Salvar: Ctrl+O, Enter, Ctrl+X

# ============================================
# PASSO 7: Rebuild completo (SEM cache)
# ============================================
docker compose build --no-cache

# ============================================
# PASSO 8: Iniciar container
# ============================================
docker compose up -d

# ============================================
# PASSO 9: Verificar logs
# ============================================
docker logs -f caostologia_homolog_app

# Aguarde até ver: "Ready in XXXms"
# Pressione Ctrl+C para sair dos logs

# ============================================
# PASSO 10: Testar
# ============================================
# Acesse: https://homolog.caostologia.com.br
# Teste: Formulário de filiação, contato, páginas
```

---

## 2. Atualizar Produção

### Servidor: `caostologia.com.br`

⚠️ **ATENÇÃO:** Produção usa chaves **LIVE** do Stripe (pagamentos reais)

```bash
# ============================================
# PASSO 1: Conectar ao servidor
# ============================================
ssh root@seu-servidor

# ============================================
# PASSO 2: Criar pasta de produção (se primeira vez)
# ============================================
mkdir -p /srv/stack/caostologia-prod/app
cd /srv/stack/caostologia-prod/app

# ============================================
# PASSO 3: Clonar repositório (se primeira vez)
# ============================================
# Se já existe, pule para PASSO 4
git clone git@bitbucket.org:caostologia/caostologia.git .
git checkout main

# ============================================
# PASSO 4: Atualizar código (se já existe)
# ============================================
cd /srv/stack/caostologia-prod/app

# Fazer backup do .env
cp .env .env.backup-$(date +%Y%m%d-%H%M%S)

# Parar container
docker compose -f docker-compose.prod.yml down

# Atualizar código
git fetch origin main
git reset --hard origin/main

# Verificar último commit
git log --oneline -3

# ============================================
# PASSO 5: Configurar .env PRODUÇÃO
# ============================================
nano .env

# Cole estas variáveis (ATENÇÃO: Stripe LIVE):
# -----------------------------------------------
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://caostologia.com.br

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://dozpqdgpdzrxftibcnbm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvenBxZGdwZHpyeGZ0aWJjbmJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4MjI5ODAsImV4cCI6MjA4NTM5ODk4MH0.PzaJMujWQuyA7CczIWmXZCtTTdqWWlzWVIy5aqUnC5k
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRvenBxZGdwZHpyeGZ0aWJjbmJtIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2OTgyMjk4MCwiZXhwIjoyMDg1Mzk4OTgwfQ.jrP5M-oT3XtlgMHgqnfCk8zRB1qnmkeeikVp_6N2sVQ

# SMTP
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_USER=contato@caostologia.com.br
SMTP_PASS=Dy>8sv13
EMAIL_FROM=contato@caostologia.com.br
EMAIL_TO=contato@caostologia.com.br

# ⚠️ Stripe LIVE - PAGAMENTOS REAIS 💰
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxxxx
STRIPE_SECRET_KEY=sk_live_xxxxx

# Google Analytics (monitoramento)
NEXT_PUBLIC_GA_ID=G-2QWDTV5V1W
# -----------------------------------------------

# Salvar: Ctrl+O, Enter, Ctrl+X

# ============================================
# PASSO 6: Rebuild completo (SEM cache)
# ============================================
docker compose -f docker-compose.prod.yml build --no-cache

# ============================================
# PASSO 7: Iniciar container
# ============================================
docker compose -f docker-compose.prod.yml up -d

# ============================================
# PASSO 8: Verificar logs
# ============================================
docker logs -f caostologia_prod_app

# Aguarde até ver: "Ready in XXXms"
# Pressione Ctrl+C para sair dos logs

# ============================================
# PASSO 9: Verificar status
# ============================================
docker compose -f docker-compose.prod.yml ps

# ============================================
# PASSO 10: Testar
# ============================================
# Acesse: https://caostologia.com.br
# Teste todas as páginas antes de fazer pagamento real
```

---

## 3. Verificações Pós-Deploy

### Checklist Homologação

```bash
# Em https://homolog.caostologia.com.br

✓ Página inicial carrega
✓ Header visível e funcional
✓ Menu mobile abre/fecha
✓ Página A Ordem carrega
✓ Páginas Laboratórios e Symphony mostram "Em Desenvolvimento"
✓ Formulário de filiação:
  - Campo de foto aparece
  - Campo "Cidade para Princípio 1" aparece
  - Submissão funciona
  - Email de notificação chega
✓ Formulário de contato:
  - Submissão funciona
  - Email de confirmação chega para usuário
  - Email de notificação chega para sistema
✓ Painel admin:
  - Login funciona (email: contato@caostologia.com.br)
  - Lista candidaturas
  - Aprovação envia email
✓ Pagamento (TESTE):
  - Use cartão: 4242 4242 4242 4242
  - Redireciona para Stripe
  - Após pagamento, redireciona para sucesso
✓ Rodapé mostra "Desenvolvido por: Pablo de Rezende"
```

---

### Checklist Produção

```bash
# Em https://caostologia.com.br

⚠️ ANTES DE LIBERAR PAGAMENTOS:

1. Verificar TODAS as funcionalidades acima
2. Fazer pagamento teste de R$ 1,00 (REAL)
3. Verificar se dinheiro aparece no Stripe
4. Verificar se salva no Supabase
5. Configurar webhook do Stripe
6. Testar aprovação de candidatura
7. Verificar envio de emails

✓ Conta Stripe ativada
✓ Dados bancários adicionados
✓ Webhook configurado
✓ Política de reembolso definida
```

---

## 4. Rollback (se necessário)

### Se algo der errado na atualização:

```bash
# ============================================
# HOMOLOGAÇÃO
# ============================================
cd /srv/stack/caostologia-homolog/app

# Parar container
docker compose down

# Voltar para commit anterior
git log --oneline -10
git reset --hard COMMIT_ANTERIOR

# Restaurar .env antigo
cp .env.backup-XXXXXXXX .env

# Rebuild e reiniciar
docker compose build --no-cache
docker compose up -d

# ============================================
# PRODUÇÃO
# ============================================
cd /srv/stack/caostologia-prod/app

# Parar container
docker compose -f docker-compose.prod.yml down

# Voltar para commit anterior
git log --oneline -10
git reset --hard COMMIT_ANTERIOR

# Restaurar .env antigo
cp .env.backup-XXXXXXXX .env

# Rebuild e reiniciar
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d
```

---

## 5. Comandos Úteis

### Ver logs em tempo real

```bash
# Homologação
docker logs -f caostologia_homolog_app

# Produção
docker logs -f caostologia_prod_app
```

### Ver últimas 100 linhas

```bash
# Homologação
docker logs --tail 100 caostologia_homolog_app

# Produção
docker logs --tail 100 caostologia_prod_app
```

### Reiniciar sem rebuild

```bash
# Homologação
docker compose restart

# Produção
docker compose -f docker-compose.prod.yml restart
```

### Ver uso de recursos

```bash
docker stats caostologia_homolog_app
docker stats caostologia_prod_app
```

### Limpar espaço em disco

```bash
# Remover imagens antigas
docker image prune -a

# Remover volumes não usados
docker volume prune

# Limpar tudo que não está em uso
docker system prune -a
```

---

## 6. Diferenças entre Ambientes

| Item | Homologação | Produção |
|------|-------------|----------|
| **URL** | homolog.caostologia.com.br | caostologia.com.br |
| **Branch** | `packeges` | `main` |
| **Stripe** | TEST (cartões fake) | LIVE (pagamentos reais) |
| **Docker Compose** | `docker-compose.yml` | `docker-compose.prod.yml` |
| **Container** | `caostologia_homolog_app` | `caostologia_prod_app` |
| **Pasta** | `/srv/stack/caostologia-homolog/app` | `/srv/stack/caostologia-prod/app` |

---

## 7. Troubleshooting

### Problema: 404 Page Not Found

```bash
# Verificar se container está rodando
docker compose ps

# Ver logs
docker logs caostologia_homolog_app

# Verificar se build terminou
docker compose build
```

---

### Problema: 502 Bad Gateway

```bash
# Verificar se aplicação iniciou
docker logs caostologia_homolog_app | grep "Ready"

# Verificar porta interna
docker compose ps

# Reiniciar
docker compose restart
```

---

### Problema: Emails não chegam

```bash
# Verificar .env
cat .env | grep EMAIL_FROM
# Deve ser: EMAIL_FROM=contato@caostologia.com.br

# Se estiver noreply, corrigir:
sed -i 's/noreply@caostologia.com.br/contato@caostologia.com.br/g' .env

# Reiniciar
docker compose restart
```

---

### Problema: Imagens não carregam

```bash
# Verificar se sharp está instalado
docker exec caostologia_homolog_app npm list sharp

# Se não estiver, rebuild:
docker compose down
docker compose build --no-cache
docker compose up -d
```

---

## 8. Monitoramento

### Logs importantes para acompanhar:

```bash
# Ver apenas erros
docker logs caostologia_prod_app 2>&1 | grep -i error

# Ver apenas Stripe
docker logs caostologia_prod_app 2>&1 | grep -i stripe

# Ver apenas Supabase
docker logs caostologia_prod_app 2>&1 | grep -i supabase

# Ver apenas emails
docker logs caostologia_prod_app 2>&1 | grep -i email
```

---

## 9. Resumo Rápido

### Atualização Rápida (sem mudanças no .env)

**Homologação:**
```bash
cd /srv/stack/caostologia-homolog/app
git pull origin packeges
docker compose down
docker compose build
docker compose up -d
```

**Produção:**
```bash
cd /srv/stack/caostologia-prod/app
git pull origin main
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.prod.yml build
docker compose -f docker-compose.prod.yml up -d
```

---

## 📞 Suporte

Problemas? Entre em contato:
- Email: contato@caostologia.com.br
- Documentação: Ver `DEPLOY.md` e `STRIPE_CONFIG.md`
