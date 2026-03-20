# Estrutura do Estado Global - Formulário de Candidatura

## Visão Geral

O estado global do formulário de candidatura é gerenciado usando **Zustand** com persistência no localStorage. Isso permite que os dados do usuário sejam salvos automaticamente enquanto ele preenche o formulário.

## Store: `candidaturaStore.ts`

### Estrutura do Estado

```typescript
interface CandidaturaStore {
  // Estado do formulário
  currentStep: number                    // Etapa atual (0, 1 ou 2)
  formData: CandidaturaFormData          // Dados do formulário
  errors: {                              // Erros de validação por etapa
    dadosPessoais: Record<string, string>
    perguntasEntrevista: Record<string, string>
  }
  
  // Ações
  setCurrentStep(step: number)
  updateDadosPessoais(data: Partial<DadosPessoais>)
  updatePerguntasEntrevista(data: Partial<PerguntasEntrevista>)
  setErrors(step, errors)
  clearErrors(step?)
  resetForm()
  submitForm()
}
```

### Estrutura dos Dados

#### 1. Dados Pessoais (`DadosPessoais`)

```typescript
{
  nome: string                    // Primeiro nome
  ultimoNome: string              // Último nome
  email: string                  // Email válido
  cpf: string                    // CPF formatado (000.000.000-00)
  telefone: string               // Telefone com DDD
  dataNascimento: string         // Data no formato YYYY-MM-DD
  endereco: string              // Endereço completo
  cidade: string                // Cidade
  estado: string                // UF (2 caracteres)
  cep: string                   // CEP formatado (00000-000)
  complemento?: string          // Complemento (opcional)
}
```

#### 2. Perguntas da Entrevista (`PerguntasEntrevista`)

```typescript
{
  dependentesMenores: string           // "sim" | "nao"
  ordemTradicional: string             // "sim" | "nao"
  ordemTradicionalQuais?: string       // Opcional, se ordemTradicional = "sim"
  disposicaoEstudar: string            // "totalmente" | "parcialmente" | "nao_disposto"
  entendimentoTaxa: string             // "sim" | "nao"
  reacaoDesafios: string               // Opções de reação
  valorizaJornada: string              // O que valoriza na jornada
  lidaInformacoes: string              // Como lida com informações
  qualidadesIdentifica: string         // Qualidade com que se identifica
  fotoPerfil?: File | null             // Arquivo de imagem (opcional)
  aceitaLGPD: boolean                  // Aceite obrigatório dos termos
}
```

### Persistência

O estado é persistido no `localStorage` com a chave `candidatura-storage`. Apenas `formData` e `currentStep` são salvos, mantendo os erros apenas em memória.

### Validação

A validação é feita usando **Zod** com schemas separados para cada etapa:

- `dadosPessoaisSchema`: Valida todos os campos pessoais
- `perguntasEntrevistaSchema`: Valida todas as respostas da entrevista
- `candidaturaFormSchema`: Schema completo para validação final

### Fluxo de Uso

1. **Usuário preenche Etapa 1 (Dados Pessoais)**
   - Dados são salvos automaticamente via `updateDadosPessoais()`
   - Validação ocorre ao clicar em "Próximo"

2. **Usuário preenche Etapa 2 (Perguntas da Entrevista)**
   - Dados são salvos via `updatePerguntasEntrevista()`
   - Validação ocorre ao clicar em "Próximo"

3. **Usuário revisa Etapa 3 (Confirmação)**
   - Visualiza todos os dados preenchidos
   - Ao clicar em "Enviar", `submitForm()` é chamado

4. **Envio**
   - `submitForm()` processa os dados
   - Pode fazer chamada para API
   - Após sucesso, pode resetar o formulário

### Exemplo de Uso

```typescript
import { useCandidaturaStore } from '@/store/candidaturaStore'

function MeuComponente() {
  const { 
    formData, 
    updateDadosPessoais, 
    currentStep,
    setCurrentStep 
  } = useCandidaturaStore()

  // Atualizar dados
  updateDadosPessoais({ nome: 'João' })

  // Acessar dados
  console.log(formData.dadosPessoais.nome)

  // Navegar entre etapas
  setCurrentStep(1)
}
```

### Reset do Formulário

Para limpar todos os dados e voltar ao estado inicial:

```typescript
const { resetForm } = useCandidaturaStore()
resetForm() // Limpa tudo e volta para etapa 0
```
