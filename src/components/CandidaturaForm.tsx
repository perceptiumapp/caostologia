'use client'

import { useState } from 'react'
import { StepIndicator, ButtonPrimary } from '@/components'
import { useCandidaturaStore } from '@/store/candidaturaStore'
import EtapaDadosPessoais from './forms/EtapaDadosPessoais'
import EtapaPerguntasEntrevista from './forms/EtapaPerguntasEntrevista'
import EtapaConfirmacao from './forms/EtapaConfirmacao'

const steps = [
  { id: '1', label: 'Dados Pessoais', description: 'Informações básicas' },
  { id: '2', label: 'Perguntas da Entrevista', description: 'Compromisso mútuo' },
  { id: '3', label: 'Confirmação', description: 'Revisão final' },
]

export default function CandidaturaForm() {
  const {
    currentStep,
    setCurrentStep,
    submitForm,
    formData,
  } = useCandidaturaStore()

  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateCurrentStep = () => {
    if (currentStep === 0) {
      const validate = (window as any).validateDadosPessoais
      return validate ? validate() : false
    }
    if (currentStep === 1) {
      const validate = (window as any).validatePerguntasEntrevista
      return validate ? validate() : false
    }
    return true
  }

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    if (!validateCurrentStep()) {
      return
    }

    setIsSubmitting(true)
    try {
      // Usa o submitForm do store que simula o envio
      await submitForm()
      
      // Sucesso
      alert('Candidatura enviada com sucesso!')
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      alert('Erro ao enviar candidatura. Tente novamente.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <EtapaDadosPessoais />
      case 1:
        return <EtapaPerguntasEntrevista />
      case 2:
        return <EtapaConfirmacao />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-dark relative overflow-hidden">
      {/* Efeito de brilho sutil no fundo */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent pointer-events-none" />
      
      <div className="container mx-auto px-4 py-12 md:py-16 relative z-10">
        {/* Container central com bordas douradas */}
        <div className="max-w-5xl mx-auto">
          <div className="border-2 border-accent rounded-lg p-6 md:p-10 bg-secondary/30 backdrop-blur-sm shadow-glow-lg">
            {/* Título principal com tipografia serif dourada */}
            <div className="text-center mb-10">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-display text-accent mb-4 tracking-wide">
                Entrevista de Filiação
              </h1>
              <div className="w-24 h-0.5 bg-gradient-accent mx-auto mb-4" />
              <p className="text-xl md:text-2xl font-display text-accent/80">
                Caostologia
              </p>
            </div>

            {/* Step Indicator */}
            <div className="mb-10">
              <StepIndicator
                steps={steps}
                currentStep={currentStep}
                onStepClick={(step) => {
                  // Permite voltar para etapas anteriores já preenchidas
                  if (step < currentStep) {
                    setCurrentStep(step)
                  }
                }}
                allowClick={true}
              />
            </div>

            {/* Conteúdo do Formulário */}
            <div className="bg-secondary/50 border border-accent/20 rounded-lg p-6 md:p-8 mb-8 backdrop-blur-sm">
              {renderStepContent()}
            </div>

            {/* Botões de Navegação */}
            <div className="flex justify-between gap-4 mb-6">
              <ButtonPrimary
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
              >
                Anterior
              </ButtonPrimary>

              {currentStep < steps.length - 1 ? (
                <ButtonPrimary
                  variant="default"
                  onClick={handleNext}
                >
                  Próximo
                </ButtonPrimary>
              ) : (
                <ButtonPrimary
                  variant="default"
                  onClick={handleSubmit}
                  isLoading={isSubmitting}
                  disabled={isSubmitting}
                >
                  Enviar Entrevista
                </ButtonPrimary>
              )}
            </div>

            {/* Indicador de progresso */}
            <div className="text-center text-text/60 text-sm">
              Etapa {currentStep + 1} de {steps.length}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
