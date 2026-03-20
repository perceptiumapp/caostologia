'use client'

import { useState } from 'react'
import { ButtonPrimary, InputText, Select, StepIndicator } from '@/components'
import type { SelectOption, Step } from '@/components'

export default function DemoPage() {
  const [inputValue, setInputValue] = useState('')
  const [selectValue, setSelectValue] = useState('')
  const [currentStep, setCurrentStep] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  const selectOptions: SelectOption[] = [
    { value: '', label: 'Selecione uma opção', disabled: true },
    { value: 'option1', label: 'Opção 1' },
    { value: 'option2', label: 'Opção 2' },
    { value: 'option3', label: 'Opção 3' },
  ]

  const steps: Step[] = [
    { id: '1', label: 'Informações', description: 'Dados básicos' },
    { id: '2', label: 'Detalhes', description: 'Informações adicionais' },
    { id: '3', label: 'Revisão', description: 'Confirme os dados' },
    { id: '4', label: 'Conclusão', description: 'Finalização' },
  ]

  const handleLoading = () => {
    setIsLoading(true)
    setTimeout(() => setIsLoading(false), 2000)
  }

  return (
    <main className="min-h-screen bg-primary">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="font-display text-gradient mb-12 text-center">
          Componentes Caostologia
        </h1>

        <div className="space-y-16">
          {/* ButtonPrimary */}
          <section aria-labelledby="buttons-heading">
            <h2 id="buttons-heading" className="text-3xl font-display mb-8 text-accent">
              ButtonPrimary
            </h2>
            <div className="card space-y-6">
              <div className="flex flex-wrap gap-4">
                <ButtonPrimary variant="default">
                  Botão Default
                </ButtonPrimary>
                <ButtonPrimary variant="outline">
                  Botão Outline
                </ButtonPrimary>
                <ButtonPrimary variant="default" disabled>
                  Botão Disabled
                </ButtonPrimary>
                <ButtonPrimary variant="outline" disabled>
                  Outline Disabled
                </ButtonPrimary>
                <ButtonPrimary variant="default" isLoading={isLoading} onClick={handleLoading}>
                  {isLoading ? 'Carregando...' : 'Clique para Loading'}
                </ButtonPrimary>
              </div>
            </div>
          </section>

          {/* InputText */}
          <section aria-labelledby="inputs-heading">
            <h2 id="inputs-heading" className="text-3xl font-display mb-8 text-accent">
              InputText
            </h2>
            <div className="card space-y-6">
              <InputText
                label="Nome completo"
                placeholder="Digite seu nome"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                required
              />
              <InputText
                label="Email"
                type="email"
                placeholder="seu@email.com"
                helperText="Digite um email válido"
              />
              <InputText
                label="Senha"
                type="password"
                placeholder="Mínimo 8 caracteres"
                error="A senha deve ter pelo menos 8 caracteres"
                required
              />
              <InputText
                label="Campo desabilitado"
                placeholder="Não é possível editar"
                disabled
              />
            </div>
          </section>

          {/* Select */}
          <section aria-labelledby="select-heading">
            <h2 id="select-heading" className="text-3xl font-display mb-8 text-accent">
              Select
            </h2>
            <div className="card space-y-6">
              <Select
                label="Selecione uma opção"
                options={selectOptions}
                placeholder="Escolha uma opção"
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
                required
              />
              <Select
                label="Select com erro"
                options={selectOptions}
                error="Este campo é obrigatório"
                value=""
                required
              />
              <Select
                label="Select desabilitado"
                options={selectOptions}
                disabled
              />
            </div>
          </section>

          {/* StepIndicator */}
          <section aria-labelledby="steps-heading">
            <h2 id="steps-heading" className="text-3xl font-display mb-8 text-accent">
              StepIndicator
            </h2>
            <div className="card space-y-6">
              <StepIndicator
                steps={steps}
                currentStep={currentStep}
                onStepClick={setCurrentStep}
                allowClick={true}
              />
              <div className="flex gap-4 justify-center">
                <ButtonPrimary
                  variant="outline"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                >
                  Anterior
                </ButtonPrimary>
                <ButtonPrimary
                  variant="default"
                  onClick={() => setCurrentStep(Math.min(steps.length - 1, currentStep + 1))}
                  disabled={currentStep === steps.length - 1}
                >
                  Próximo
                </ButtonPrimary>
              </div>
              <p className="text-center text-text/60">
                Passo atual: {currentStep + 1} de {steps.length}
              </p>
            </div>
          </section>

          {/* Paleta de Cores */}
          <section aria-labelledby="colors-heading">
            <h2 id="colors-heading" className="text-3xl font-display mb-8 text-accent">
              Paleta de Cores
            </h2>
            <div className="card">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-2">
                  <div className="w-full h-24 bg-primary border border-accent/30 rounded"></div>
                  <p className="text-sm text-text/70">Primary</p>
                  <p className="text-xs text-text/50">#000000</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-24 bg-secondary border border-accent/30 rounded"></div>
                  <p className="text-sm text-text/70">Secondary</p>
                  <p className="text-xs text-text/50">#1F1F1F</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-24 bg-accent border border-accent/30 rounded"></div>
                  <p className="text-sm text-text/70">Accent</p>
                  <p className="text-xs text-text/50">#D4A017</p>
                </div>
                <div className="space-y-2">
                  <div className="w-full h-24 bg-text border border-accent/30 rounded"></div>
                  <p className="text-sm text-text/70">Text</p>
                  <p className="text-xs text-text/50">#FFFFFF</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
