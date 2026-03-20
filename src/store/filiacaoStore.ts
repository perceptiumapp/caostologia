import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { DadosPessoaisFiliacao, PerguntasFiliacao } from '@/schemas/filiacaoSchema'

export interface FiliacaoFormState {
  dadosPessoais: Partial<DadosPessoaisFiliacao>
  perguntas: Partial<PerguntasFiliacao>
  fotoPerfil: File | null
}

interface FiliacaoStore {
  formData: FiliacaoFormState
  errors: Record<string, string>
  isSubmitting: boolean
  isSubmitted: boolean

  // Ações
  updateDadosPessoais: (data: Partial<DadosPessoaisFiliacao>) => void
  updatePerguntas: (data: Partial<PerguntasFiliacao>) => void
  setFotoPerfil: (file: File | null) => void
  setErrors: (errors: Record<string, string>) => void
  clearError: (field: string) => void
  clearAllErrors: () => void
  setSubmitting: (value: boolean) => void
  setSubmitted: (value: boolean) => void
  resetForm: () => void
}

const initialState: FiliacaoFormState = {
  dadosPessoais: {},
  perguntas: {},
  fotoPerfil: null,
}

export const useFiliacaoStore = create<FiliacaoStore>()(
  persist(
    (set) => ({
      formData: initialState,
      errors: {},
      isSubmitting: false,
      isSubmitted: false,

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

      updatePerguntas: (data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            perguntas: {
              ...state.formData.perguntas,
              ...data,
            },
          },
        }))
      },

      setFotoPerfil: (file) => {
        set((state) => ({
          formData: {
            ...state.formData,
            fotoPerfil: file,
          },
        }))
      },

      setErrors: (errors) => {
        set({ errors })
      },

      clearError: (field) => {
        set((state) => {
          const newErrors = { ...state.errors }
          delete newErrors[field]
          return { errors: newErrors }
        })
      },

      clearAllErrors: () => {
        set({ errors: {} })
      },

      setSubmitting: (value) => {
        set({ isSubmitting: value })
      },

      setSubmitted: (value) => {
        set({ isSubmitted: value })
      },

      resetForm: () => {
        set({
          formData: initialState,
          errors: {},
          isSubmitting: false,
          isSubmitted: false,
        })
      },
    }),
    {
      name: 'filiacao-storage',
      partialize: (state) => ({
        formData: {
          dadosPessoais: state.formData.dadosPessoais,
          perguntas: state.formData.perguntas,
          // Não persiste arquivo
        },
      }),
    }
  )
)
