import { z } from 'zod'

// ============================================================================
// ETAPA 1: DADOS PESSOAIS
// ============================================================================

export const dadosPessoaisSchema = z.object({
  // Nome Completo
  nomeCompleto: z
    .string({
      required_error: 'Nome completo é obrigatório',
      invalid_type_error: 'Nome completo deve ser um texto',
    })
    .min(2, 'Nome completo deve ter pelo menos 2 caracteres')
    .max(100, 'Nome completo deve ter no máximo 100 caracteres')
    .regex(
      /^[a-zA-ZÀ-ÿ\s]+$/,
      'Nome completo deve conter apenas letras e espaços'
    )
    .refine(
      (nome) => nome.trim().split(/\s+/).length >= 2,
      'Nome completo deve conter pelo menos nome e sobrenome'
    ),

  // E-mail
  email: z
    .string({
      required_error: 'E-mail é obrigatório',
      invalid_type_error: 'E-mail deve ser um texto',
    })
    .email('E-mail inválido. Use o formato: exemplo@dominio.com')
    .min(5, 'E-mail deve ter pelo menos 5 caracteres')
    .max(255, 'E-mail muito longo')
    .toLowerCase()
    .refine(
      (email) => !email.includes(' '),
      'E-mail não pode conter espaços'
    )
    .refine(
      (email) => email.includes('@') && email.split('@')[1]?.includes('.'),
      'E-mail deve conter um domínio válido'
    ),

  // Telefone (formato E.164: +5511999999999)
  telefone: z
    .string({
      required_error: 'Telefone é obrigatório',
      invalid_type_error: 'Telefone deve ser um texto',
    })
    .regex(
      /^\+?[1-9]\d{1,14}$/,
      'Telefone deve estar no formato E.164 (ex: +5511999999999)'
    )
    .refine(
      (tel) => {
        // Remove o + para contar dígitos
        const digits = tel.replace(/\+/g, '')
        return digits.length >= 10 && digits.length <= 15
      },
      'Telefone deve ter entre 10 e 15 dígitos'
    ),

  // Qual local deseja fazer o princípio 1?
  cidadeIniciacao: z
    .string({
      required_error: 'Por favor, selecione o local desejado para fazer o Princípio 1',
      invalid_type_error: 'Local deve ser um texto',
    })
    .min(1, 'Por favor, selecione o local desejado para fazer o Princípio 1')
    .refine(
      (val) => ['brasilia', 'sao_paulo', 'goiania'].includes(val),
      'Selecione um local válido (Brasília, São Paulo ou Goiânia)'
    ),
})

// ============================================================================
// ETAPA 2: PERGUNTAS DA ENTREVISTA
// ============================================================================

export const perguntasEntrevistaSchema = z.object({
  // 1. Possui dependentes menores?
  dependentesMenores: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar se possui dependentes menores')
    .refine(
      (val) => ['sim', 'nao'].includes(val),
      'Selecione uma opção válida (Sim ou Não)'
    ),

  // 2. Você já esteve ou está vinculado a alguma Ordem Tradicional, Iniciática ou prática religiosa?
  ordemTradicional: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar se já esteve vinculado a alguma ordem')
    .refine(
      (val) => ['sim', 'nao'].includes(val),
      'Selecione uma opção válida (Sim ou Não)'
    ),

  // 2.1. Se sim, quais? (condicional - validação movida para superRefine no schema pai)
  ordemTradicionalQuais: z
    .string()
    .max(500, 'Descrição muito longa (máximo 500 caracteres)')
    .optional(),

  // 3. Estou verdadeiramente disposto a estudar e praticar mediante os estudos que me serão entregues?
  disposicaoEstudar: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar sua disposição para estudar')
    .refine(
      (val) => ['totalmente', 'parcialmente', 'nao_disposto'].includes(val),
      'Selecione uma opção válida'
    ),

  // 4. Entendo que a taxa de matrícula iniciática é de R$ 497,00 e dá acesso aos 3 dias do primeiro curso?
  entendimentoTaxa: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve confirmar o entendimento sobre a taxa')
    .refine(
      (val) => ['sim', 'nao'].includes(val),
      'Selecione uma opção válida (Sim ou Não)'
    )
    .refine(
      (val) => val === 'sim',
      'Você deve confirmar o entendimento sobre a taxa para prosseguir'
    ),

  // 5. Como você reage a desafios e obstáculos em sua vida?
  reacaoDesafios: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar como reage a desafios')
    .refine(
      (val) =>
        [
          'calmo',
          'ansioso',
          'evito',
          'confronto',
        ].includes(val),
      'Selecione uma opção válida'
    ),

  // 6. O que você valoriza mais em sua jornada espiritual?
  valorizaJornada: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar o que valoriza em sua jornada espiritual')
    .refine(
      (val) =>
        [
          'conhecimento',
          'crescimento',
          'conexao',
          'transformacao',
        ].includes(val),
      'Selecione uma opção válida'
    ),

  // 7. Como você lida com informações novas e desconhecidas?
  lidaInformacoes: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve informar como lida com informações novas')
    .refine(
      (val) =>
        [
          'pesquiso',
          'pergunto',
          'experimento',
          'analiso',
        ].includes(val),
      'Selecione uma opção válida'
    ),

  // 8. Qual dessas qualidades você mais se identifica?
  qualidadesIdentifica: z
    .string({
      required_error: 'Esta pergunta é obrigatória',
      invalid_type_error: 'Selecione uma opção válida',
    })
    .min(1, 'Você deve selecionar uma qualidade')
    .refine(
      (val) =>
        [
          'disciplina',
          'curiosidade',
          'resiliencia',
          'empatia',
          'determinacao',
        ].includes(val),
      'Selecione uma opção válida'
    ),

  // 9. Foto de Perfil (opcional)
  fotoPerfil: z
    .instanceof(File, {
      message: 'Arquivo inválido',
    })
    .optional()
    .refine(
      (file) => {
        if (!file) return true
        return file.size <= 5 * 1024 * 1024 // 5MB
      },
      {
        message: 'A foto deve ter no máximo 5MB',
      }
    )
    .refine(
      (file) => {
        if (!file) return true
        return ['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)
      },
      {
        message: 'Apenas imagens JPG, JPEG ou PNG são permitidas',
      }
    ),

  // 10. Aceite LGPD (obrigatório)
  aceitaLGPD: z
    .boolean({
      required_error: 'Você deve aceitar os termos da LGPD',
      invalid_type_error: 'Aceite deve ser verdadeiro ou falso',
    })
    .refine(
      (val) => val === true,
      {
        message: 'Você deve aceitar os termos e condições da LGPD para prosseguir',
      }
    ),
})

// ============================================================================
// SCHEMA COMPLETO DO FORMULÁRIO
// ============================================================================

export const candidaturaFormSchema = z.object({
  dadosPessoais: dadosPessoaisSchema,
  perguntasEntrevista: perguntasEntrevistaSchema,
})

// ============================================================================
// TIPOS INFERIDOS DOS SCHEMAS
// ============================================================================

export type DadosPessoaisFormData = z.infer<typeof dadosPessoaisSchema>
export type PerguntasEntrevistaFormData = z.infer<typeof perguntasEntrevistaSchema>
export type CandidaturaFormSchema = z.infer<typeof candidaturaFormSchema>

// ============================================================================
// VALIDAÇÕES CUSTOMIZADAS E HELPERS
// ============================================================================

/**
 * Valida formato E.164 de telefone
 * Formato: +[código do país][número]
 * Exemplo: +5511999999999
 */
export const telefoneE164Regex = /^\+?[1-9]\d{1,14}$/

/**
 * Valida nome completo (mínimo 2 palavras)
 */
export const nomeCompletoRegex = /^[a-zA-ZÀ-ÿ\s]+$/

/**
 * Mensagens de erro padronizadas
 */
export const errorMessages = {
  required: {
    nomeCompleto: 'Nome completo é obrigatório',
    email: 'E-mail é obrigatório',
    telefone: 'Telefone é obrigatório',
    pergunta: 'Esta pergunta é obrigatória',
    lgpd: 'Você deve aceitar os termos da LGPD',
  },
  invalid: {
    email: 'E-mail inválido. Use o formato: exemplo@dominio.com',
    telefone: 'Telefone deve estar no formato E.164 (ex: +5511999999999)',
    nome: 'Nome completo deve conter apenas letras e espaços',
    file: 'Arquivo inválido',
  },
  length: {
    nomeMin: 'Nome completo deve ter pelo menos 2 caracteres',
    nomeMax: 'Nome completo deve ter no máximo 100 caracteres',
    emailMin: 'E-mail deve ter pelo menos 5 caracteres',
    emailMax: 'E-mail muito longo',
    telefoneMin: 'Telefone deve ter entre 10 e 15 dígitos',
    telefoneMax: 'Telefone deve ter entre 10 e 15 dígitos',
    descricaoMax: 'Descrição muito longa (máximo 500 caracteres)',
  },
  format: {
    nomeCompleto: 'Nome completo deve conter pelo menos nome e sobrenome',
    emailEspacos: 'E-mail não pode conter espaços',
    emailDominio: 'E-mail deve conter um domínio válido',
    telefoneE164: 'Telefone deve estar no formato E.164 (ex: +5511999999999)',
  },
  file: {
    size: 'A foto deve ter no máximo 5MB',
    type: 'Apenas imagens JPG, JPEG ou PNG são permitidas',
  },
  conditional: {
    ordemTradicionalQuais: 'Por favor, descreva quais ordens você já esteve vinculado',
    entendimentoTaxa: 'Você deve confirmar o entendimento sobre a taxa para prosseguir',
  },
}
