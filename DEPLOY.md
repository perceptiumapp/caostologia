# Caostologia - Guia de Deploy

## Pré-requisitos

- Git instalado localmente
- Acesso SSH ao servidor
- Docker e Docker Compose no servidor
- Repositório configurado no Bitbucket

---

## Fluxo de Deploy

### 1. No computador local (Windows)

```bash
# Verificar mudanças
git status

# Adicionar arquivos modificados
git add .

# Fazer commit (descreva a alteração)
git commit -m "descrição da alteração"

# Enviar para o Bitbucket
git push origin main
```

### 2. No servidor (via SSH)

```bash
# Conectar ao servidor
ssh root@seu-servidor

# Entrar na pasta do projeto
cd /srv/stack/caostologia-homolog/app

# Baixar as alterações
git pull origin main

# Parar, reconstruir e reiniciar
docker compose down
docker compose build --no-cache
docker compose up -d

# Verificar se está funcionando
docker logs -f caostologia_homolog_app
```

---

## Comandos Úteis

### Rebuild rápido (sem cache)
Use quando alterar `package.json` ou tiver problemas:

```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

### Rebuild com cache (mais rápido)
Use para mudanças simples em código:

```bash
docker compose down
docker compose build
docker compose up -d
```

### Ver logs em tempo real

```bash
docker logs -f caostologia_homolog_app
```

### Ver últimas 100 linhas de log

```bash
docker logs --tail 100 caostologia_homolog_app
```

### Reiniciar container sem rebuild

```bash
docker compose restart
```

### Parar tudo

```bash
docker compose down
```

### Ver status dos containers

```bash
docker compose ps
```

### Limpar imagens não utilizadas

```bash
docker image prune -a
```

---

## Estrutura de Pastas no Servidor

```
/srv/stack/caostologia-homolog/
└── app/                    # Código fonte (clone do repositório)
    ├── .env               # Variáveis de ambiente (produção)
    ├── docker-compose.yml # Configuração Docker
    ├── Dockerfile         # Build da imagem
    └── src/               # Código Next.js
```

---

## Ambientes

| Ambiente     | URL                              | Pasta no Servidor                    | Docker Compose           |
|--------------|----------------------------------|--------------------------------------|--------------------------|
| Homologação  | https://homolog.caostologia.com.br | `/srv/stack/caostologia-homolog/app`   | `docker-compose.yml`     |
| Produção     | https://caostologia.com.br         | `/srv/stack/caostologia-prod/app`      | `docker-compose.prod.yml`|

---

## Deploy em Produção

### Configuração inicial (primeira vez)

```bash
# Criar pasta para produção
mkdir -p /srv/stack/caostologia-prod/app
cd /srv/stack/caostologia-prod/app

# Clonar repositório
git clone git@bitbucket.org:caostologia/caostologia.git .

# Checkout da branch main
git checkout main

# Criar arquivo .env com as variáveis de produção
nano .env
```

### Conteúdo do .env de produção

```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://caostologia.com.br

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://dozpqdgpdzrxftibcnbm.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key

# SMTP
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_USER=contato@caostologia.com.br
SMTP_PASS=sua-senha
EMAIL_FROM=contato@caostologia.com.br
EMAIL_TO=contato@caostologia.com.br

# Stripe (usar chaves de PRODUÇÃO, não test)
STRIPE_SECRET_KEY=sk_live_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Build e iniciar produção

```bash
cd /srv/stack/caostologia-prod/app

# Build usando docker-compose.prod.yml
docker compose -f docker-compose.prod.yml build --no-cache

# Iniciar
docker compose -f docker-compose.prod.yml up -d

# Ver logs
docker logs -f caostologia_prod_app
```

### Atualizar produção

```bash
cd /srv/stack/caostologia-prod/app

# Baixar alterações
git pull origin main

# Rebuild e reiniciar
docker compose -f docker-compose.prod.yml down
docker compose -f docker-compose.prod.yml build --no-cache
docker compose -f docker-compose.prod.yml up -d

# Verificar logs
docker logs -f caostologia_prod_app
```

---

## Variáveis de Ambiente

O arquivo `.env` no servidor deve conter:

```env
# App
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://homolog.caostologia.com.br

# Supabase
NEXT_PUBLIC_SUPABASE_URL=sua-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave
SUPABASE_SERVICE_ROLE_KEY=sua-service-key

# SMTP (Email)
SMTP_HOST=smtp.hostinger.com
SMTP_PORT=587
SMTP_USER=contato@caostologia.com.br
SMTP_PASS=sua-senha
EMAIL_FROM=contato@caostologia.com.br
EMAIL_TO=contato@caostologia.com.br

# Stripe (TEST para homologação, LIVE para produção)
# Ver STRIPE_CONFIG.md para detalhes completos
STRIPE_SECRET_KEY=sk_test_xxxxx
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
```

---

## Troubleshooting

### Erro: Container name already in use

```bash
docker stop caostologia_homolog_app
docker rm caostologia_homolog_app
docker compose up -d
```

### Erro: Module not found durante build

```bash
# Limpar cache e reconstruir
docker compose down
docker compose build --no-cache
docker compose up -d
```

### Erro: 502 Bad Gateway

Verifique se o container está rodando:

```bash
docker compose ps
docker logs caostologia_homolog_app
```

### Ver uso de recursos

```bash
docker stats caostologia_homolog_app
```

---

## Contato

- **Email:** contato@caostologia.com.br
- **Repositório:** https://bitbucket.org/caostologia/caostologia
