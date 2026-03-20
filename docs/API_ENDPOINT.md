# API Endpoint - Candidatura

## 📍 Endpoint

```
POST /api/candidates/submit
```

## 📝 Descrição

Endpoint REST para submeter candidaturas à Ordem Caostologia. Valida os dados do formulário e processa a candidatura.

---

## 🔄 Métodos HTTP

### POST

Submete uma nova candidatura.

#### Request Body

```json
{
  "dadosPessoais": {
    "nomeCompleto": "João Silva",
    "email": "joao@example.com",
    "telefone": "+5511999999999"
  },
  "perguntasEntrevista": {
    "dependentesMenores": "nao",
    "ordemTradicional": "sim",
    "ordemTradicionalQuais": "Ordem Rosa Cruz",
    "disposicaoEstudar": "totalmente",
    "entendimentoTaxa": "sim",
    "reacaoDesafios": "calmo",
    "valorizaJornada": "conhecimento",
    "lidaInformacoes": "pesquiso",
    "qualidadesIdentifica": "disciplina",
    "aceitaLGPD": true
  }
}
```

#### Headers

```
Content-Type: application/json
```

#### Response 200 OK

```json
{
  "success": true,
  "message": "Candidatura enviada com sucesso!",
  "data": {
    "candidaturaId": "CAND-1234567890-abc123",
    "submittedAt": "2025-01-29T12:00:00.000Z"
  }
}
```

#### Response 400 Bad Request (Validação)

```json
{
  "success": false,
  "error": "Dados inválidos",
  "message": "Por favor, corrija os erros no formulário",
  "details": [
    {
      "field": "dadosPessoais.email",
      "message": "E-mail inválido. Use o formato: exemplo@dominio.com",
      "code": "invalid_string"
    },
    {
      "field": "perguntasEntrevista.aceitaLGPD",
      "message": "Você deve aceitar os termos e condições da LGPD para prosseguir",
      "code": "custom"
    }
  ]
}
```

#### Response 400 Bad Request (JSON Inválido)

```json
{
  "success": false,
  "error": "Formato inválido",
  "message": "O corpo da requisição deve ser um JSON válido"
}
```

#### Response 500 Internal Server Error

```json
{
  "success": false,
  "error": "Erro interno do servidor",
  "message": "Ocorreu um erro ao processar sua candidatura. Tente novamente mais tarde."
}
```

---

### GET

Retorna informações sobre o endpoint.

#### Response 200 OK

```json
{
  "endpoint": "/api/candidates/submit",
  "method": "POST",
  "description": "Endpoint para submeter candidatura à Ordem Caostologia",
  "requiredFields": {
    "dadosPessoais": {
      "nomeCompleto": "string (obrigatório)",
      "email": "string (obrigatório, formato email)",
      "telefone": "string (obrigatório, formato E.164)"
    },
    "perguntasEntrevista": {
      "dependentesMenores": "string (obrigatório)",
      "ordemTradicional": "string (obrigatório)",
      "disposicaoEstudar": "string (obrigatório)",
      "entendimentoTaxa": "string (obrigatório)",
      "reacaoDesafios": "string (obrigatório)",
      "valorizaJornada": "string (obrigatório)",
      "lidaInformacoes": "string (obrigatório)",
      "qualidadesIdentifica": "string (obrigatório)",
      "aceitaLGPD": "boolean (obrigatório, deve ser true)"
    }
  }
}
```

---

## 🔍 Validação

O endpoint utiliza o schema Zod (`candidaturaFormSchema`) para validar todos os campos:

- **Dados Pessoais**: nome completo, email, telefone (E.164)
- **Perguntas da Entrevista**: todas as perguntas obrigatórias + aceite LGPD

Erros de validação são retornados com:
- Campo específico com erro
- Mensagem de erro customizada
- Código do erro

---

## 📦 Exemplo de Uso

### JavaScript/TypeScript

```typescript
import { apiClient } from '@/lib/api-client'

const candidaturaData = {
  dadosPessoais: {
    nomeCompleto: 'João Silva',
    email: 'joao@example.com',
    telefone: '+5511999999999'
  },
  perguntasEntrevista: {
    dependentesMenores: 'nao',
    ordemTradicional: 'nao',
    disposicaoEstudar: 'totalmente',
    entendimentoTaxa: 'sim',
    reacaoDesafios: 'calmo',
    valorizaJornada: 'conhecimento',
    lidaInformacoes: 'pesquiso',
    qualidadesIdentifica: 'disciplina',
    aceitaLGPD: true
  }
}

const response = await apiClient.submitCandidatura(candidaturaData)

if (response.success) {
  console.log('Candidatura ID:', response.data?.candidaturaId)
} else {
  console.error('Erros:', response.details)
}
```

### cURL

```bash
curl -X POST http://localhost:3000/api/candidates/submit \
  -H "Content-Type: application/json" \
  -d '{
    "dadosPessoais": {
      "nomeCompleto": "João Silva",
      "email": "joao@example.com",
      "telefone": "+5511999999999"
    },
    "perguntasEntrevista": {
      "dependentesMenores": "nao",
      "ordemTradicional": "nao",
      "disposicaoEstudar": "totalmente",
      "entendimentoTaxa": "sim",
      "reacaoDesafios": "calmo",
      "valorizaJornada": "conhecimento",
      "lidaInformacoes": "pesquiso",
      "qualidadesIdentifica": "disciplina",
      "aceitaLGPD": true
    }
  }'
```

---

## 🛠️ Próximos Passos

Para produção, você deve implementar:

1. **Persistência de Dados**
   - Salvar no banco de dados (PostgreSQL, MongoDB, etc.)
   - Tratar upload de arquivos (foto de perfil)

2. **Notificações**
   - Email de confirmação para o candidato
   - Notificação para administradores

3. **Segurança**
   - Rate limiting
   - Autenticação/autorização (se necessário)
   - Sanitização de dados
   - Validação de CSRF

4. **Logging**
   - Registrar todas as submissões
   - Monitorar erros

5. **Testes**
   - Testes unitários
   - Testes de integração
   - Testes E2E
