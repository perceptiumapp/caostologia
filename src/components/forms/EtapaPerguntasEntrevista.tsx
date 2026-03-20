'use client'

import { useEffect, useCallback, useMemo } from 'react'
import { Select, SelectOption } from '@/components'
import { useCandidaturaStore } from '@/store/candidaturaStore'
import { perguntasEntrevistaSchema } from '@/schemas/candidaturaSchema'

export default function EtapaPerguntasEntrevista() {
  const { formData, updatePerguntasEntrevista, errors, setErrors, clearErrors } = useCandidaturaStore()

  const perguntas = useMemo(() => formData.perguntasEntrevista || {}, [formData.perguntasEntrevista])

  const handleChange = (field: string, value: string | boolean) => {
    updatePerguntasEntrevista({ [field]: value })
    if (errors.perguntasEntrevista[field as keyof typeof errors.perguntasEntrevista]) {
      clearErrors('perguntasEntrevista')
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      updatePerguntasEntrevista({ fotoPerfil: file })
    }
  }

  const validateStep = useCallback(() => {
    try {
      perguntasEntrevistaSchema.parse(perguntas)
      clearErrors('perguntasEntrevista')
      return true
    } catch (error: unknown) {
      const zodError = error as { errors?: Array<{ path: string[]; message: string }> }
      if (zodError.errors) {
        const fieldErrors: Record<string, string> = {}
        zodError.errors.forEach((err) => {
          const field = err.path[0]
          fieldErrors[field] = err.message
        })
        setErrors('perguntasEntrevista', fieldErrors)
      }
      return false
    }
  }, [perguntas, clearErrors, setErrors])

  useEffect(() => {
    ;(window as any).validatePerguntasEntrevista = validateStep
    return () => {
      delete (window as any).validatePerguntasEntrevista
    }
  }, [validateStep])

  const opcoesSimNao: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'sim', label: 'Sim' },
    { value: 'nao', label: 'Não' },
  ]

  const opcoesDisposicao: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'totalmente', label: 'Totalmente disposto' },
    { value: 'parcialmente', label: 'Parcialmente disposto' },
    { value: 'nao_disposto', label: 'Não disposto' },
  ]

  const opcoesReacao: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'calmo', label: 'Mantenho a calma e busco soluções' },
    { value: 'ansioso', label: 'Fico ansioso mas procuro resolver' },
    { value: 'evito', label: 'Tendo a evitar ou adiar' },
    { value: 'confronto', label: 'Enfrento diretamente' },
  ]

  const opcoesValoriza: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'conhecimento', label: 'Conhecimento e sabedoria' },
    { value: 'crescimento', label: 'Crescimento pessoal' },
    { value: 'conexao', label: 'Conexão espiritual' },
    { value: 'transformacao', label: 'Transformação interior' },
  ]

  const opcoesLida: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'pesquiso', label: 'Pesquiso e estudo profundamente' },
    { value: 'pergunto', label: 'Pergunto a pessoas experientes' },
    { value: 'experimento', label: 'Experimento e aprendo na prática' },
    { value: 'analiso', label: 'Analiso cuidadosamente antes de agir' },
  ]

  const opcoesQualidades: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'disciplina', label: 'Disciplina' },
    { value: 'curiosidade', label: 'Curiosidade' },
    { value: 'resiliencia', label: 'Resiliência' },
    { value: 'empatia', label: 'Empatia' },
    { value: 'determinacao', label: 'Determinação' },
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-display text-accent mb-2 tracking-wide">
          Perguntas da Entrevista
        </h2>
        <div className="w-16 h-0.5 bg-gradient-accent mx-auto" />
      </div>

      <div className="space-y-6">
        <Select
          label="Possui dependentes menores?"
          options={opcoesSimNao}
          value={perguntas.dependentesMenores || ''}
          onChange={(e) => handleChange('dependentesMenores', e.target.value)}
          error={errors.perguntasEntrevista.dependentesMenores}
          required
        />

        <Select
          label="Você já esteve ou está vinculado a alguma Ordem Tradicional, Iniciática ou prática religiosa?"
          options={opcoesSimNao}
          value={perguntas.ordemTradicional || ''}
          onChange={(e) => handleChange('ordemTradicional', e.target.value)}
          error={errors.perguntasEntrevista.ordemTradicional}
          required
        />

        {perguntas.ordemTradicional === 'sim' && (
          <div className="ml-4">
            <label className="block text-sm font-semibold text-text mb-2">
              Se sim, quais?
            </label>
            <input
              type="text"
              value={perguntas.ordemTradicionalQuais || ''}
              onChange={(e) => handleChange('ordemTradicionalQuais', e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-accent/30 text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-200"
              placeholder="Descreva brevemente"
            />
          </div>
        )}

        <Select
          label="Estou verdadeiramente disposto a estudar e praticar mediante os estudos que me serão entregues?"
          options={opcoesDisposicao}
          value={perguntas.disposicaoEstudar || ''}
          onChange={(e) => handleChange('disposicaoEstudar', e.target.value)}
          error={errors.perguntasEntrevista.disposicaoEstudar}
          required
        />

        <Select
          label="Entendo que a taxa de matrícula iniciática é de R$ 497,00 e dá acesso aos 3 dias do primeiro curso?"
          options={opcoesSimNao}
          value={perguntas.entendimentoTaxa || ''}
          onChange={(e) => handleChange('entendimentoTaxa', e.target.value)}
          error={errors.perguntasEntrevista.entendimentoTaxa}
          required
        />

        <Select
          label="Como você reage a desafios e obstáculos em sua vida?"
          options={opcoesReacao}
          value={perguntas.reacaoDesafios || ''}
          onChange={(e) => handleChange('reacaoDesafios', e.target.value)}
          error={errors.perguntasEntrevista.reacaoDesafios}
          required
        />

        <Select
          label="O que você valoriza mais em sua jornada espiritual?"
          options={opcoesValoriza}
          value={perguntas.valorizaJornada || ''}
          onChange={(e) => handleChange('valorizaJornada', e.target.value)}
          error={errors.perguntasEntrevista.valorizaJornada}
          required
        />

        <Select
          label="Como você lida com informações novas e desconhecidas?"
          options={opcoesLida}
          value={perguntas.lidaInformacoes || ''}
          onChange={(e) => handleChange('lidaInformacoes', e.target.value)}
          error={errors.perguntasEntrevista.lidaInformacoes}
          required
        />

        <Select
          label="Qual dessas qualidades você mais se identifica?"
          options={opcoesQualidades}
          value={perguntas.qualidadesIdentifica || ''}
          onChange={(e) => handleChange('qualidadesIdentifica', e.target.value)}
          error={errors.perguntasEntrevista.qualidadesIdentifica}
          required
        />

        <div>
          <label className="block text-sm font-semibold text-text mb-2">
            Envie uma Foto de Perfil
          </label>
          <div className="flex items-center gap-4">
            <label className="cursor-pointer">
              <span className="btn-secondary inline-block">
                Escolher arquivo
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/jpg"
                onChange={handleFileChange}
                className="hidden"
                aria-label="Selecionar foto de perfil"
              />
            </label>
            <span className="text-text/60 text-sm">
              {perguntas.fotoPerfil
                ? (perguntas.fotoPerfil as File).name
                : 'Nenhum arquivo escolhido'}
            </span>
          </div>
          {errors.perguntasEntrevista.fotoPerfil && (
            <p className="mt-2 text-sm text-accent" role="alert">
              {errors.perguntasEntrevista.fotoPerfil}
            </p>
          )}
        </div>

        <div className="flex items-start gap-3 p-4 bg-secondary rounded-lg border border-accent/20">
          <input
            type="checkbox"
            id="aceitaLGPD"
            checked={perguntas.aceitaLGPD || false}
            onChange={(e) => handleChange('aceitaLGPD', e.target.checked)}
            className="mt-1 w-5 h-5 rounded border-accent/30 bg-secondary text-accent focus:ring-2 focus:ring-accent cursor-pointer"
            aria-required="true"
          />
          <label htmlFor="aceitaLGPD" className="text-text text-sm cursor-pointer">
            Sim, eu Aceito os Termos e Condições da LGPD. Entendo que meus dados
            pessoais serão processados de acordo com a Lei Geral de Proteção de Dados.
          </label>
        </div>
        {errors.perguntasEntrevista.aceitaLGPD && (
          <p className="text-sm text-accent ml-7" role="alert">
            {errors.perguntasEntrevista.aceitaLGPD}
          </p>
        )}
      </div>
    </div>
  )
}
