import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Tipos para os dados do formulário
export interface DadosPessoais {
  nome: string
  ultimoNome: string
  email: string
  cpf: string
  telefone: string
  dataNascimento: string
  cidadeIniciacao: string
  endereco: string
  cidade: string
  estado: string
  cep: string
  complemento: string
}

export interface PerguntasEntrevista {
  dependentesMenores: string
  ordemTradicional: string
  ordemTradicionalQuais?: string
  disposicaoEstudar: string
  entendimentoTaxa: string
  reacaoDesafios: string
  valorizaJornada: string
  lidaInformacoes: string
  qualidadesIdentifica: string
  fotoPerfil?: File | null
  aceitaLGPD: boolean
}

export interface CandidaturaFormData {
  dadosPessoais: Partial<DadosPessoais>
  perguntasEntrevista: Partial<PerguntasEntrevista>
}

interface CandidaturaStore {
  // Estado do formulário
  currentStep: number
  formData: CandidaturaFormData
  
  // Erros de validação
  errors: {
    dadosPessoais: Partial<Record<keyof DadosPessoais, string>>
    perguntasEntrevista: Partial<Record<keyof PerguntasEntrevista, string>>
  }
  
  // Ações
  setCurrentStep: (step: number) => void
  updateDadosPessoais: (data: Partial<DadosPessoais>) => void
  updatePerguntasEntrevista: (data: Partial<PerguntasEntrevista>) => void
  setErrors: (step: 'dadosPessoais' | 'perguntasEntrevista', errors: Record<string, string>) => void
  clearErrors: (step?: 'dadosPessoais' | 'perguntasEntrevista') => void
  resetForm: () => void
  submitForm: () => Promise<void>
}

const initialState: CandidaturaFormData = {
  dadosPessoais: {},
  perguntasEntrevista: {},
}

export const useCandidaturaStore = create<CandidaturaStore>()(
  persist(
    (set, get) => ({
      currentStep: 0,
      formData: initialState,
      errors: {
        dadosPessoais: {},
        perguntasEntrevista: {},
      },

      setCurrentStep: (step) => {
        set({ currentStep: step })
      },

      updateDadosPessoais: (data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            dadosPessoais: {
              ...state.formData.dadosPessoais,
              ...data,
            },
          },
        }))
      },

      updatePerguntasEntrevista: (data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            perguntasEntrevista: {
              ...state.formData.perguntasEntrevista,
              ...data,
            },
          },
        }))
      },

      setErrors: (step, errors) => {
        set((state) => ({
          errors: {
            ...state.errors,
            [step]: errors,
          },
        }))
      },

      clearErrors: (step) => {
        if (step) {
          set((state) => ({
            errors: {
              ...state.errors,
              [step]: {},
            },
          }))
        } else {
          set({
            errors: {
              dadosPessoais: {},
              perguntasEntrevista: {},
            },
          })
        }
      },

      resetForm: () => {
        set({
          currentStep: 0,
          formData: initialState,
          errors: {
            dadosPessoais: {},
            perguntasEntrevista: {},
          },
        })
      },

      submitForm: async () => {
        // Aqui você implementaria a lógica de envio para o backend
        const { formData } = get()
        console.log('Submitting form:', formData)
        
        // Simulação de envio
        await new Promise((resolve) => setTimeout(resolve, 1000))
        
        // Após envio bem-sucedido, você pode resetar o formulário
        // get().resetForm()
      },
    }),
    {
      name: 'candidatura-storage',
      partialize: (state) => ({
        formData: state.formData,
        currentStep: state.currentStep,
      }),
    }
  )
)
