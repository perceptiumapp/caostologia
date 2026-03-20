# Documentação Completa dos Campos do Formulário de Candidatura

## 📋 Visão Geral

Este documento lista todos os campos do formulário de candidatura da Ordem Caostologia, incluindo tipos, validações e mensagens de erro.

---

## 🎯 ETAPA 1: DADOS PESSOAIS

### 1. Nome Completo
- **Tipo**: `text` (input de texto)
- **Obrigatório**: ✅ Sim
- **Validações Zod**:
  ```typescript
  z.string()
    .min(2, 'Nome completo deve ter pelo menos 2 caracteres')
    .max(100, 'Nome completo deve ter no máximo 100 caracteres')
    .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome completo deve conter apenas letras e espaços')
    .refine((nome) => nome.trim().split(/\s+/).length >= 2, 
            'Nome completo deve conter pelo menos nome e sobrenome')
  ```
- **Mensagens de Erro**:
  - Campo vazio: `"Nome completo é obrigatório"`
  - Menos de 2 caracteres: `"Nome completo deve ter pelo menos 2 caracteres"`
  - Mais de 100 caracteres: `"Nome completo deve ter no máximo 100 caracteres"`
  - Caracteres inválidos: `"Nome completo deve conter apenas letras e espaços"`
  - Apenas um nome: `"Nome completo deve conter pelo menos nome e sobrenome"`

---

### 2. E-mail
- **Tipo**: `email` (input de email)
- **Obrigatório**: ✅ Sim
- **Validações Zod**:
  ```typescript
  z.string()
    .email('E-mail inválido. Use o formato: exemplo@dominio.com')
    .min(5, 'E-mail deve ter pelo menos 5 caracteres')
    .max(255, 'E-mail muito longo')
    .toLowerCase()
    .refine((email) => !email.includes(' '), 'E-mail não pode conter espaços')
    .refine((email) => email.includes('@') && email.split('@')[1]?.includes('.'), 
            'E-mail deve conter um domínio válido')
  ```
- **Mensagens de Erro**:
  - Campo vazio: `"E-mail é obrigatório"`
  - Formato inválido: `"E-mail inválido. Use o formato: exemplo@dominio.com"`
  - Menos de 5 caracteres: `"E-mail deve ter pelo menos 5 caracteres"`
  - Mais de 255 caracteres: `"E-mail muito longo"`
  - Contém espaços: `"E-mail não pode conter espaços"`
  - Domínio inválido: `"E-mail deve conter um domínio válido"`

---

### 3. Telefone
- **Tipo**: `tel` (input de telefone)
- **Formato**: E.164 (ex: `+5511999999999`)
- **Obrigatório**: ✅ Sim
- **Validações Zod**:
  ```typescript
  z.string()
    .regex(/^\+?[1-9]\d{1,14}$/, 
           'Telefone deve estar no formato E.164 (ex: +5511999999999)')
    .refine((tel) => {
      const digits = tel.replace(/\+/g, '')
      return digits.length >= 10 && digits.length <= 15
    }, 'Telefone deve ter entre 10 e 15 dígitos')
  ```
- **Mensagens de Erro**:
  - Campo vazio: `"Telefone é obrigatório"`
  - Formato inválido: `"Telefone deve estar no formato E.164 (ex: +5511999999999)"`
  - Menos de 10 dígitos: `"Telefone deve ter entre 10 e 15 dígitos"`
  - Mais de 15 dígitos: `"Telefone deve ter entre 10 e 15 dígitos"`

**Exemplos válidos**:
- `+5511999999999`
- `5511999999999`
- `11999999999`

---

## 🎯 ETAPA 2: PERGUNTAS DA ENTREVISTA

### 1. Possui dependentes menores?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `sim` - Sim
  - `nao` - Não
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar se possui dependentes menores')
    .refine((val) => ['sim', 'nao'].includes(val), 
            'Selecione uma opção válida (Sim ou Não)')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida (Sim ou Não)"`

---

### 2. Você já esteve ou está vinculado a alguma Ordem Tradicional, Iniciática ou prática religiosa?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `sim` - Sim
  - `nao` - Não
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar se já esteve vinculado a alguma ordem')
    .refine((val) => ['sim', 'nao'].includes(val), 
            'Selecione uma opção válida (Sim ou Não)')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida (Sim ou Não)"`

---

### 2.1. Se sim, quais? (Condicional)
- **Tipo**: `text` (input de texto)
- **Obrigatório**: ⚠️ Sim, apenas se a pergunta 2 for "sim"
- **Validações Zod**:
  ```typescript
  z.string()
    .max(500, 'Descrição muito longa (máximo 500 caracteres)')
    .optional()
    .refine((val, ctx) => {
      const parent = ctx.parent as { ordemTradicional?: string }
      if (parent.ordemTradicional === 'sim') {
        return val && val.trim().length > 0
      }
      return true
    }, {
      message: 'Por favor, descreva quais ordens você já esteve vinculado'
    })
  ```
- **Mensagens de Erro**:
  - Campo vazio quando obrigatório: `"Por favor, descreva quais ordens você já esteve vinculado"`
  - Mais de 500 caracteres: `"Descrição muito longa (máximo 500 caracteres)"`

---

### 3. Estou verdadeiramente disposto a estudar e praticar mediante os estudos que me serão entregues?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `totalmente` - Totalmente disposto
  - `parcialmente` - Parcialmente disposto
  - `nao_disposto` - Não disposto
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar sua disposição para estudar')
    .refine((val) => ['totalmente', 'parcialmente', 'nao_disposto'].includes(val), 
            'Selecione uma opção válida')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida"`

---

### 4. Entendo que a taxa de matrícula é de R$ 497,00 e dá acesso aos 3 dias do primeiro curso?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `sim` - Sim
  - `nao` - Não
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve confirmar o entendimento sobre a taxa')
    .refine((val) => ['sim', 'nao'].includes(val), 
            'Selecione uma opção válida (Sim ou Não)')
    .refine((val) => val === 'sim', 
            'Você deve confirmar o entendimento sobre a taxa para prosseguir')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor "não": `"Você deve confirmar o entendimento sobre a taxa para prosseguir"`
  - Valor inválido: `"Selecione uma opção válida (Sim ou Não)"`

---

### 5. Como você reage a desafios e obstáculos em sua vida?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `calmo` - Mantenho a calma e busco soluções
  - `ansioso` - Fico ansioso mas procuro resolver
  - `evito` - Tendo a evitar ou adiar
  - `confronto` - Enfrento diretamente
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar como reage a desafios')
    .refine((val) => ['calmo', 'ansioso', 'evito', 'confronto'].includes(val), 
            'Selecione uma opção válida')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida"`

---

### 6. O que você valoriza mais em sua jornada espiritual?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `conhecimento` - Conhecimento e sabedoria
  - `crescimento` - Crescimento pessoal
  - `conexao` - Conexão espiritual
  - `transformacao` - Transformação interior
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar o que valoriza em sua jornada espiritual')
    .refine((val) => ['conhecimento', 'crescimento', 'conexao', 'transformacao'].includes(val), 
            'Selecione uma opção válida')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida"`

---

### 7. Como você lida com informações novas e desconhecidas?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `pesquiso` - Pesquiso e estudo profundamente
  - `pergunto` - Pergunto a pessoas experientes
  - `experimento` - Experimento e aprendo na prática
  - `analiso` - Analiso cuidadosamente antes de agir
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve informar como lida com informações novas')
    .refine((val) => ['pesquiso', 'pergunto', 'experimento', 'analiso'].includes(val), 
            'Selecione uma opção válida')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida"`

---

### 8. Qual dessas qualidades você mais se identifica?
- **Tipo**: `select` (dropdown)
- **Obrigatório**: ✅ Sim
- **Opções**:
  - `disciplina` - Disciplina
  - `curiosidade` - Curiosidade
  - `resiliencia` - Resiliência
  - `empatia` - Empatia
  - `determinacao` - Determinação
- **Validações Zod**:
  ```typescript
  z.string()
    .min(1, 'Você deve selecionar uma qualidade')
    .refine((val) => ['disciplina', 'curiosidade', 'resiliencia', 'empatia', 'determinacao'].includes(val), 
            'Selecione uma opção válida')
  ```
- **Mensagens de Erro**:
  - Não selecionado: `"Esta pergunta é obrigatória"`
  - Valor inválido: `"Selecione uma opção válida"`

---

### 9. Foto de Perfil
- **Tipo**: `file` (upload de arquivo)
- **Obrigatório**: ❌ Não (opcional)
- **Formatos aceitos**: JPG, JPEG, PNG
- **Tamanho máximo**: 5MB
- **Validações Zod**:
  ```typescript
  z.instanceof(File)
    .optional()
    .refine((file) => {
      if (!file) return true
      return file.size <= 5 * 1024 * 1024 // 5MB
    }, {
      message: 'A foto deve ter no máximo 5MB'
    })
    .refine((file) => {
      if (!file) return true
      return ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)
    }, {
      message: 'Apenas imagens JPG, JPEG ou PNG são permitidas'
    })
  ```
- **Mensagens de Erro**:
  - Arquivo muito grande: `"A foto deve ter no máximo 5MB"`
  - Formato inválido: `"Apenas imagens JPG, JPEG ou PNG são permitidas"`
  - Arquivo inválido: `"Arquivo inválido"`

---

### 10. Aceite dos Termos LGPD
- **Tipo**: `checkbox` (caixa de seleção)
- **Obrigatório**: ✅ Sim
- **Validações Zod**:
  ```typescript
  z.boolean()
    .refine((val) => val === true, {
      message: 'Você deve aceitar os termos e condições da LGPD para prosseguir'
    })
  ```
- **Mensagens de Erro**:
  - Não marcado: `"Você deve aceitar os termos e condições da LGPD para prosseguir"`

---

## 📊 Resumo das Validações

### Etapa 1 (Dados Pessoais)
- ✅ 3 campos obrigatórios
- ✅ Validação de formato E.164 para telefone
- ✅ Validação de email com múltiplas regras
- ✅ Validação de nome completo (mínimo 2 palavras)

### Etapa 2 (Perguntas da Entrevista)
- ✅ 9 perguntas obrigatórias (8 selects + 1 checkbox)
- ✅ 1 campo condicional (texto)
- ✅ 1 campo opcional (upload de foto)
- ✅ Validação condicional para campo "ordemTradicionalQuais"
- ✅ Validação obrigatória de aceite LGPD

---

## 🔍 Exemplo de Uso do Schema

```typescript
import { candidaturaFormSchema } from '@/schemas/candidaturaSchema'

// Validar dados completos
try {
  const validatedData = candidaturaFormSchema.parse({
    dadosPessoais: {
      nomeCompleto: 'João Silva',
      email: 'joao@example.com',
      telefone: '+5511999999999'
    },
    perguntasEntrevista: {
      dependentesMenores: 'nao',
      ordemTradicional: 'sim',
      ordemTradicionalQuais: 'Ordem Rosa Cruz',
      disposicaoEstudar: 'totalmente',
      entendimentoTaxa: 'sim',
      reacaoDesafios: 'calmo',
      valorizaJornada: 'conhecimento',
      lidaInformacoes: 'pesquiso',
      qualidadesIdentifica: 'disciplina',
      aceitaLGPD: true
    }
  })
} catch (error) {
  // Tratar erros de validação
  console.error(error.errors)
}
```
