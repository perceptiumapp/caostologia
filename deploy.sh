#!/bin/bash
# ========================================
# CAOSTOLOGIA - Script de Deploy
# ========================================

set -e

echo "========================================="
echo "  CAOSTOLOGIA - Deploy Homologação"
echo "========================================="

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Verificar se está no diretório correto
if [ ! -f "docker-compose.yml" ]; then
    echo -e "${RED}Erro: docker-compose.yml não encontrado!${NC}"
    echo "Execute este script no diretório /srv/stack/caostologia-homolog"
    exit 1
fi

# Verificar se .env existe
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}Aviso: .env não encontrado!${NC}"
    echo "Copie .env.server para .env e preencha as variáveis:"
    echo "  cp .env.server .env"
    echo "  nano .env"
    exit 1
fi

echo -e "${GREEN}1. Parando container antigo (se existir)...${NC}"
docker compose down || true

echo -e "${GREEN}2. Buildando nova imagem...${NC}"
docker compose build --no-cache

echo -e "${GREEN}3. Iniciando container...${NC}"
docker compose up -d

echo -e "${GREEN}4. Verificando status...${NC}"
sleep 3
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Ports}}"

echo ""
echo -e "${GREEN}5. Testando aplicação...${NC}"
sleep 5
docker logs caostologia_homolog_app --tail 20

echo ""
echo "========================================="
echo -e "${GREEN}Deploy concluído!${NC}"
echo "URL: https://homolog.caostologia.com.br"
echo "========================================="
