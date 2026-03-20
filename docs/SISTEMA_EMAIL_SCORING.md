# Sistema de Email e Scoring - Caostologia

## Visão Geral

O sistema analisa automaticamente cada candidatura, calcula uma pontuação baseada nas respostas e envia um email formatado para análise humana ou por IA.

---

## Sistema de Scoring

### Categorias de Avaliação

| Categoria | Pontuação Máxima | O que avalia |
|-----------|------------------|--------------|
| **Compromisso** | 25 pontos | Disposição para estudar, praticar e seguir estatutos |
| **Alinhamento Espiritual** | 25 pontos | Crença em força superior, compreensão do sigilo, valores |
| **Valores e Ética** | 25 pontos | Respeito à diversidade, leis, entendimento financeiro |
| **Perfil Comportamental** | 25 pontos | Reação a desafios, abertura a novidades, qualidades |

### Critérios de Classificação

| Status | Percentual | Descrição |
|--------|------------|-----------|
| **APROVADO** | ≥ 75% | Candidato atende aos critérios |
| **ANÁLISE MANUAL** | 40-74% | Requer avaliação humana |
| **REPROVADO** | < 40% ou alertas críticos | Não atende aos requisitos |

### Alertas Críticos (Reprovação Automática)

- Não respeita diversidade
- Não respeita leis do país

---

## Configuração de Email

### 1. Variáveis de Ambiente

Adicione no arquivo `.env.local`:

```env
# Servidor SMTP
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587

# Credenciais
SMTP_USER=seu-email@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx

# Destinatários
EMAIL_TO=candidaturas@caostologia.com.br
EMAIL_FROM=noreply@caostologia.com.br
```

### 2. Configuração Gmail

Para usar o Gmail:

1. Acesse [Google Account](https://myaccount.google.com/)
2. Vá em "Segurança" > "Verificação em duas etapas" (ative se necessário)
3. Acesse [App Passwords](https://myaccount.google.com/apppasswords)
4. Crie uma nova senha de app para "Email"
5. Use essa senha no `SMTP_PASS`

### 3. Outros Provedores

**SendGrid:**
```env
SMTP_HOST=smtp.sendgrid.net
SMTP_PORT=587
SMTP_USER=apikey
SMTP_PASS=SG.xxxx
```

**Office 365:**
```env
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=seu-email@empresa.com
SMTP_PASS=sua-senha
```

---

## Formato do Email

### Estrutura

O email é enviado em 3 formatos:

1. **HTML** - Visual bonito para leitura humana
2. **Texto Plano** - Para clientes de email simples
3. **JSON Estruturado** - Para processamento por IA

### Exemplo de JSON para IA

```json
{
  "_metadata": {
    "versao": "1.0",
    "tipo": "CANDIDATURA_FILIACAO",
    "candidaturaId": "CAND-1706123456789-ABC1234",
    "dataEnvio": "2024-01-24T15:30:00.000Z"
  },
  "analise": {
    "status": "APROVADO",
    "pontuacao": {
      "total": 82,
      "maximo": 100,
      "percentual": 82
    },
    "categorias": {
      "compromisso": { "pontos": 21, "maximo": 25 },
      "alinhamento": { "pontos": 20, "maximo": 25 },
      "valores": { "pontos": 22, "maximo": 25 },
      "perfil": { "pontos": 19, "maximo": 25 }
    },
    "alertas": [],
    "destaques": [
      "Alta disposição para estudar",
      "Crença estabelecida em força superior",
      "Perfil resiliente e persistente"
    ]
  },
  "candidato": {
    "identificacao": {
      "nomeCompleto": "João Silva",
      "email": "joao@email.com",
      "telefone": "+5511999999999",
      "cpf": "123.456.789-00",
      "dataNascimento": "1985-03-15"
    },
    "endereco": {
      "logradouro": "Rua das Flores, 123",
      "complemento": "Apto 45",
      "cidade": "São Paulo",
      "estado": "SP",
      "cep": "01234-567"
    }
  },
  "respostas": {
    "compromisso": {
      "disposicaoEstudar": "totalmente",
      "proponhoPraticar": "sim",
      "comprometoEstatutos": "sim"
    },
    "alinhamentoEspiritual": {
      "acreditaDeus": "sim",
      "compreendoConhecimento": "sim",
      "valorizaJornada": "autoconhecimento"
    },
    "valoresEtica": {
      "respeitaDiversidade": "sim",
      "respeitaLeis": "sim",
      "entendimentoTaxa": "sim"
    },
    "perfilComportamental": {
      "reacaoDesafios": "persisto",
      "lidaInformacoes": "pesquiso",
      "qualidadesIdentifica": "determinacao"
    }
  }
}
```

---

## Uso por IA

### Prompt para Análise

Você pode usar este prompt para uma IA analisar as candidaturas:

```
Analise a candidatura a seguir e forneça:
1. Resumo do perfil do candidato
2. Pontos fortes identificados
3. Pontos de atenção
4. Recomendação final (aprovar/reprovar/entrevistar)
5. Sugestões para entrevista (se aplicável)

Use o JSON estruturado para sua análise.
```

### Estatísticas Automáticas

O JSON permite gerar estatísticas como:

- Taxa de aprovação por período
- Distribuição de scores por categoria
- Alertas mais frequentes
- Correlação entre respostas e aprovação

---

## Arquivos do Sistema

| Arquivo | Descrição |
|---------|-----------|
| `src/lib/scoring.ts` | Lógica de pontuação e classificação |
| `src/lib/email-service.ts` | Geração e envio de emails |
| `src/app/api/candidates/submit/route.ts` | API que processa candidaturas |

---

## Testando o Sistema

### 1. Sem SMTP (Desenvolvimento)

O sistema funciona sem SMTP configurado. O email é logado no console:

```bash
npm run dev
# Preencha o formulário em /filiacao
# Veja o email no terminal
```

### 2. Com SMTP (Produção)

Configure as variáveis de ambiente e teste:

```bash
# Crie .env.local com as credenciais
npm run dev
# Preencha o formulário
# Verifique o email recebido
```

---

## Personalizações

### Alterar Critérios de Aprovação

Edite `src/lib/scoring.ts`:

```typescript
// Linha ~130 - Alterar percentual de aprovação
if (percentual >= 75) {  // Mude para 70, 80, etc.
  status = 'APROVADO'
}
```

### Alterar Pontuação de Respostas

Cada resposta tem um valor configurável. Exemplo:

```typescript
// Disposição para estudar
switch (perguntas.disposicaoEstudar) {
  case 'totalmente':
    compromisso += 8  // Altere o peso aqui
    break
  // ...
}
```

### Adicionar Novos Alertas

```typescript
// Adicionar alerta personalizado
if (perguntas.algumaCondicao === 'valor') {
  alertas.push('Descrição do alerta')
}
```
