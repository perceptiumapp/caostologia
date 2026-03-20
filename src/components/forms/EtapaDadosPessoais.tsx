'use client'

import { useEffect, useCallback, useMemo } from 'react'
import { InputText } from '@/components'
import { useCandidaturaStore } from '@/store/candidaturaStore'
import { dadosPessoaisSchema } from '@/schemas/candidaturaSchema'

export default function EtapaDadosPessoais() {
  const { formData, updateDadosPessoais, errors, setErrors, clearErrors } = useCandidaturaStore()

  const dadosPessoais = useMemo(() => formData.dadosPessoais || {}, [formData.dadosPessoais])

  const handleChange = (field: string, value: string) => {
    updateDadosPessoais({ [field]: value })
    // Limpa erro do campo quando o usuário começa a digitar
    if (errors.dadosPessoais[field as keyof typeof errors.dadosPessoais]) {
      clearErrors('dadosPessoais')
    }
  }

  const validateStep = useCallback(() => {
    try {
      dadosPessoaisSchema.parse(dadosPessoais)
      clearErrors('dadosPessoais')
      return true
    } catch (error: unknown) {
      const zodError = error as { errors?: Array<{ path: string[]; message: string }> }
      if (zodError.errors) {
        const fieldErrors: Record<string, string> = {}
        zodError.errors.forEach((err) => {
          const field = err.path[0]
          fieldErrors[field] = err.message
        })
        setErrors('dadosPessoais', fieldErrors)
      }
      return false
    }
  }, [dadosPessoais, clearErrors, setErrors])

  // Expõe função de validação para o componente pai
  useEffect(() => {
    ;(window as any).validateDadosPessoais = validateStep
    return () => {
      delete (window as any).validateDadosPessoais
    }
  }, [validateStep])

  const estados = [
    'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA',
    'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN',
    'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'
  ]

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-display text-accent mb-2 tracking-wide">
          Dados Pessoais
        </h2>
        <div className="w-16 h-0.5 bg-gradient-accent mx-auto" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <InputText
          label="Nome"
          placeholder="Primeiro Nome"
          value={dadosPessoais.nome || ''}
          onChange={(e) => handleChange('nome', e.target.value)}
          error={errors.dadosPessoais.nome}
          required
        />

        <InputText
          label="Último Nome"
          placeholder="Último Nome"
          value={dadosPessoais.ultimoNome || ''}
          onChange={(e) => handleChange('ultimoNome', e.target.value)}
          error={errors.dadosPessoais.ultimoNome}
          required
        />

        <InputText
          label="Email"
          type="email"
          placeholder="seu@email.com"
          value={dadosPessoais.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          error={errors.dadosPessoais.email}
          required
        />

        <InputText
          label="CPF"
          placeholder="000.000.000-00"
          value={dadosPessoais.cpf || ''}
          onChange={(e) => handleChange('cpf', e.target.value)}
          error={errors.dadosPessoais.cpf}
          required
          maxLength={14}
        />

        <InputText
          label="Telefone"
          type="tel"
          placeholder="(00) 00000-0000"
          value={dadosPessoais.telefone || ''}
          onChange={(e) => handleChange('telefone', e.target.value)}
          error={errors.dadosPessoais.telefone}
          required
        />

        <InputText
          label="Data de Nascimento"
          type="date"
          value={dadosPessoais.dataNascimento || ''}
          onChange={(e) => handleChange('dataNascimento', e.target.value)}
          error={errors.dadosPessoais.dataNascimento}
          required
        />

        <div className="w-full">
          <label className="block text-sm font-semibold text-text mb-2">
            Qual local deseja fazer o princípio 1? <span className="text-accent ml-1">*</span>
          </label>
          <select
            value={dadosPessoais.cidadeIniciacao || ''}
            onChange={(e) => handleChange('cidadeIniciacao', e.target.value)}
            className={`w-full px-4 py-3 bg-[#F5F0E8] border rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:border-gold-400 ${
              errors.dadosPessoais.cidadeIniciacao
                ? 'border-red-500 focus:ring-red-400'
                : 'border-gold-300/50'
            }`}
            required
          >
            <option value="">Selecione o local</option>
            <option value="brasilia">Brasília - DF</option>
            <option value="sao_paulo">São Paulo - SP</option>
            <option value="goiania">Goiânia - GO</option>
          </select>
          {errors.dadosPessoais.cidadeIniciacao && (
            <p className="mt-2 text-sm text-red-600">
              {errors.dadosPessoais.cidadeIniciacao}
            </p>
          )}
          <p className="mt-1 text-xs text-gray-500">
            Local onde deseja realizar o curso de iniciação de 3 dias
          </p>
        </div>

        <InputText
          label="Endereço"
          placeholder="Rua, Avenida, etc."
          value={dadosPessoais.endereco || ''}
          onChange={(e) => handleChange('endereco', e.target.value)}
          error={errors.dadosPessoais.endereco}
          required
          className="md:col-span-2"
        />

        <InputText
          label="Cidade"
          placeholder="Cidade"
          value={dadosPessoais.cidade || ''}
          onChange={(e) => handleChange('cidade', e.target.value)}
          error={errors.dadosPessoais.cidade}
          required
        />

        <div className="w-full">
          <label className="block text-sm font-semibold text-text mb-2">
            Estado <span className="text-accent ml-1">*</span>
          </label>
          <select
            value={dadosPessoais.estado || ''}
            onChange={(e) => handleChange('estado', e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-secondary border border-accent/30 text-text focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-all duration-200"
          >
            <option value="">Selecione o estado</option>
            {estados.map((estado) => (
              <option key={estado} value={estado}>
                {estado}
              </option>
            ))}
          </select>
          {errors.dadosPessoais.estado && (
            <p className="mt-2 text-sm text-accent" role="alert">
              {errors.dadosPessoais.estado}
            </p>
          )}
        </div>

        <InputText
          label="CEP"
          placeholder="00000-000"
          value={dadosPessoais.cep || ''}
          onChange={(e) => handleChange('cep', e.target.value)}
          error={errors.dadosPessoais.cep}
          required
          maxLength={9}
        />

        <InputText
          label="Complemento"
          placeholder="Complemento (opcional)"
          value={dadosPessoais.complemento || ''}
          onChange={(e) => handleChange('complemento', e.target.value)}
          error={errors.dadosPessoais.complemento}
          className="md:col-span-2"
        />
      </div>
    </div>
  )
}
