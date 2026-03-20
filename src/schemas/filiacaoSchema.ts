import { z } from 'zod'

// ============================================================================
// SCHEMA COMPLETO DE FILIAÇÃO (alinhado com o formulário do site)
// ============================================================================

// Dados Pessoais
export const dadosPessoaisFiliacaoSchema = z.object({
  nome: z
    .string({ required_error: 'Nome é obrigatório' })
    .min(2, 'Nome deve ter pelo menos 2 caracteres')
    .max(50, 'Nome deve ter no máximo 50 caracteres'),

  ultimoNome: z
    .string({ required_error: 'Último nome é obrigatório' })
    .min(2, 'Último nome deve ter pelo menos 2 caracteres')
    .max(50, 'Último nome deve ter no máximo 50 caracteres'),

  email: z
    .string({ required_error: 'Email é obrigatório' })
    .email('Email inválido')
    .max(255, 'Email muito longo'),

  telefone: z
    .string({ required_error: 'Telefone é obrigatório' })
    .min(10, 'Telefone deve ter pelo menos 10 dígitos')
    .max(20, 'Telefone inválido'),

  cpf: z
    .string({ required_error: 'CPF é obrigatório' })
    .regex(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/, 'CPF inválido'),

  dataNascimento: z
    .string({ required_error: 'Data de nascimento é obrigatória' })
    .min(1, 'Data de nascimento é obrigatória'),

  cidadeIniciacao: z
    .string({ required_error: 'Por favor, selecione o local desejado para fazer o Princípio 1' })
    .min(1, 'Por favor, selecione o local desejado para fazer o Princípio 1')
    .refine(
      (val) => ['brasilia', 'sao_paulo', 'goiania'].includes(val),
      'Selecione um local válido'
    ),

  endereco: z
    .string({ required_error: 'Endereço é obrigatório' })
    .min(5, 'Endereço deve ter pelo menos 5 caracteres')
    .max(200, 'Endereço muito longo'),

  complemento: z
    .string()
    .max(100, 'Complemento muito longo')
    .optional(),

  cidade: z
    .string({ required_error: 'Cidade é obrigatória' })
    .min(2, 'Cidade é obrigatória')
    .max(100, 'Cidade inválida'),

  estado: z
    .string({ required_error: 'Estado é obrigatório' })
    .min(2, 'Estado é obrigatório')
    .max(2, 'Estado deve ter 2 caracteres'),

  cep: z
    .string({ required_error: 'CEP é obrigatório' })
    .regex(/^\d{5}-?\d{3}$/, 'CEP inválido'),
})

// Perguntas da Entrevista (todas do site original)
export const perguntasFiliacaoSchema = z.object({
  dependentesMenores: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  ordemTradicional: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  ordemTradicionalQuais: z
    .string()
    .max(500, 'Descrição muito longa')
    .optional(),

  disposicaoEstudar: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  proponhoPraticar: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  acreditaDeus: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  respeitaDiversidade: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  respeitaLeis: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  comprometoEstatutos: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  compreendoConhecimento: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  entendimentoTaxa: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  reacaoDesafios: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  valorizaJornada: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  lidaInformacoes: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  qualidadesIdentifica: z
    .string({ required_error: 'Esta pergunta é obrigatória' })
    .min(1, 'Esta pergunta é obrigatória'),

  aceitaLGPD: z
    .boolean({ required_error: 'Você deve aceitar os termos da LGPD' })
    .refine((val) => val === true, 'Você deve aceitar os termos da LGPD'),
})

// Schema completo
export const filiacaoFormSchema = z.object({
  dadosPessoais: dadosPessoaisFiliacaoSchema,
  perguntas: perguntasFiliacaoSchema,
})

// Tipos inferidos
export type DadosPessoaisFiliacao = z.infer<typeof dadosPessoaisFiliacaoSchema>
export type PerguntasFiliacao = z.infer<typeof perguntasFiliacaoSchema>
export type FiliacaoFormData = z.infer<typeof filiacaoFormSchema>
