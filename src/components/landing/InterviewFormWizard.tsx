'use client'

import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { z } from 'zod'
import { useRouter } from 'next/navigation'

interface InterviewFormWizardProps {
  isOpen: boolean
  onClose: () => void
}

// --- Zod Schemas per step ---

const step1Schema = z.object({
  nome: z.string().min(3, 'Nome completo é obrigatório'),
  whatsapp: z.string().min(10, 'WhatsApp inválido'),
  email: z.string().email('Email inválido'),
  cidadeEstado: z.string().min(2, 'Cidade / Estado é obrigatório'),
  idade: z
    .number({ invalid_type_error: 'Idade é obrigatória' })
    .min(18, 'Idade mínima: 18 anos'),
})

const step2Schema = z.object({
  motivacao: z.string().min(10, 'Por favor, conte-nos mais (mínimo 10 caracteres)'),
  buscando: z.array(z.string()).min(1, 'Selecione ao menos uma opção'),
  experienciaAnterior: z.enum(['sim', 'nao'], {
    required_error: 'Selecione uma opção',
  }),
  experienciaDetalhe: z.string().optional(),
})

const step3Schema = z.object({
  importancia: z.string().min(10, 'Por favor, elabore sua resposta (mínimo 10 caracteres)'),
  reorganizar: z.string().min(10, 'Por favor, elabore sua resposta (mínimo 10 caracteres)'),
  dispostoProcesso: z.enum(['sim', 'nao'], {
    required_error: 'Selecione uma opção',
  }),
})

const step4Schema = z.object({
  aceite1: z.literal(true, {
    errorMap: () => ({ message: 'Você deve aceitar todos os termos' }),
  }),
  aceite2: z.literal(true, {
    errorMap: () => ({ message: 'Você deve aceitar todos os termos' }),
  }),
  aceite3: z.literal(true, {
    errorMap: () => ({ message: 'Você deve aceitar todos os termos' }),
  }),
  aceite4: z.literal(true, {
    errorMap: () => ({ message: 'Você deve aceitar todos os termos' }),
  }),
})

// --- Types ---

interface FormData {
  nome: string
  whatsapp: string
  email: string
  cidadeEstado: string
  idade: number | ''
  motivacao: string
  buscando: string[]
  experienciaAnterior: 'sim' | 'nao' | ''
  experienciaDetalhe: string
  importancia: string
  reorganizar: string
  dispostoProcesso: 'sim' | 'nao' | ''
  aceite1: boolean
  aceite2: boolean
  aceite3: boolean
  aceite4: boolean
}

const TOTAL_STEPS = 4

const buscandoOptions = [
  'Direção',
  'Reorganização',
  'Profundidade',
  'Disciplina',
  'Transformação',
]

const initialFormData: FormData = {
  nome: '',
  whatsapp: '',
  email: '',
  cidadeEstado: '',
  idade: '',
  motivacao: '',
  buscando: [],
  experienciaAnterior: '',
  experienciaDetalhe: '',
  importancia: '',
  reorganizar: '',
  dispostoProcesso: '',
  aceite1: false,
  aceite2: false,
  aceite3: false,
  aceite4: false,
}

export default function InterviewFormWizard({ isOpen, onClose }: InterviewFormWizardProps) {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [direction, setDirection] = useState(1)

  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const updateField = useCallback(
    <K extends keyof FormData>(field: K, value: FormData[K]) => {
      setFormData((prev) => ({ ...prev, [field]: value }))
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    },
    []
  )

  const toggleBuscando = useCallback((option: string) => {
    setFormData((prev) => {
      const current = prev.buscando
      const next = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option]
      return { ...prev, buscando: next }
    })
    setErrors((prev) => {
      const next = { ...prev }
      delete next['buscando']
      return next
    })
  }, [])

  const validateStep = useCallback((): boolean => {
    let result: z.SafeParseReturnType<unknown, unknown>

    switch (step) {
      case 1:
        result = step1Schema.safeParse({
          nome: formData.nome,
          whatsapp: formData.whatsapp,
          email: formData.email,
          cidadeEstado: formData.cidadeEstado,
          idade: formData.idade === '' ? undefined : Number(formData.idade),
        })
        break
      case 2:
        result = step2Schema.safeParse({
          motivacao: formData.motivacao,
          buscando: formData.buscando,
          experienciaAnterior: formData.experienciaAnterior || undefined,
          experienciaDetalhe: formData.experienciaDetalhe,
        })
        break
      case 3:
        result = step3Schema.safeParse({
          importancia: formData.importancia,
          reorganizar: formData.reorganizar,
          dispostoProcesso: formData.dispostoProcesso || undefined,
        })
        break
      case 4:
        result = step4Schema.safeParse({
          aceite1: formData.aceite1,
          aceite2: formData.aceite2,
          aceite3: formData.aceite3,
          aceite4: formData.aceite4,
        })
        break
      default:
        return true
    }

    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.errors.forEach((err) => {
        const key = err.path[0] as string
        if (!fieldErrors[key]) {
          fieldErrors[key] = err.message
        }
      })
      setErrors(fieldErrors)
      return false
    }

    setErrors({})
    return true
  }, [step, formData])

  const handleNext = useCallback(() => {
    if (!validateStep()) return
    setDirection(1)
    setStep((s) => Math.min(s + 1, TOTAL_STEPS))
  }, [validateStep])

  const handleBack = useCallback(() => {
    setDirection(-1)
    setStep((s) => Math.max(s - 1, 1))
    setErrors({})
  }, [])

  const handleSubmit = useCallback(async () => {
    if (!validateStep()) return

    setIsSubmitting(true)
    try {
      const res = await fetch('/api/landing/entrevista', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome,
          whatsapp: formData.whatsapp,
          email: formData.email,
          cidadeEstado: formData.cidadeEstado,
          idade: Number(formData.idade),
          motivacao: formData.motivacao,
          buscando: formData.buscando,
          experienciaAnterior: formData.experienciaAnterior,
          experienciaDetalhe: formData.experienciaDetalhe,
          importancia: formData.importancia,
          reorganizar: formData.reorganizar,
          dispostoProcesso: formData.dispostoProcesso,
        }),
      })

      if (res.ok) {
        router.push('/landing/obrigado')
      } else {
        setErrors({ submit: 'Erro ao enviar. Tente novamente.' })
      }
    } catch {
      setErrors({ submit: 'Erro de conexão. Tente novamente.' })
    } finally {
      setIsSubmitting(false)
    }
  }, [formData, validateStep, router])

  const handleClose = useCallback(() => {
    setStep(1)
    setFormData(initialFormData)
    setErrors({})
    onClose()
  }, [onClose])

  const progressPercent = ((step - 1) / (TOTAL_STEPS - 1)) * 100

  // --- Input class helpers ---
  const inputBase =
    'w-full bg-dark-600 border border-dark-200 rounded-lg px-4 py-3 text-white font-sans text-base placeholder:text-dark-50 focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-400/30 transition-colors'
  const errorClass = 'border-red-500/60 focus:border-red-400'

  const slideVariants = {
    enter: (d: number) => ({
      x: d > 0 ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (d: number) => ({
      x: d > 0 ? -80 : 80,
      opacity: 0,
    }),
  }

  // --- Render helpers ---

  function renderError(field: string) {
    if (!errors[field]) return null
    return <p className="mt-1 text-sm text-red-400 font-sans">{errors[field]}</p>
  }

  function renderStep1() {
    return (
      <div className="space-y-5">
        <h3 className="text-xl font-display text-gold-400 mb-6">Dados Basicos</h3>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            Nome completo *
          </label>
          <input
            type="text"
            value={formData.nome}
            onChange={(e) => updateField('nome', e.target.value)}
            className={`${inputBase} ${errors.nome ? errorClass : ''}`}
            placeholder="Seu nome completo"
          />
          {renderError('nome')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            WhatsApp *
          </label>
          <input
            type="tel"
            value={formData.whatsapp}
            onChange={(e) => updateField('whatsapp', e.target.value)}
            className={`${inputBase} ${errors.whatsapp ? errorClass : ''}`}
            placeholder="(00) 00000-0000"
          />
          {renderError('whatsapp')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">Email *</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={`${inputBase} ${errors.email ? errorClass : ''}`}
            placeholder="seu@email.com"
          />
          {renderError('email')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            Cidade / Estado *
          </label>
          <input
            type="text"
            value={formData.cidadeEstado}
            onChange={(e) => updateField('cidadeEstado', e.target.value)}
            className={`${inputBase} ${errors.cidadeEstado ? errorClass : ''}`}
            placeholder="Ex: Sao Paulo / SP"
          />
          {renderError('cidadeEstado')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">Idade *</label>
          <input
            type="number"
            value={formData.idade}
            onChange={(e) =>
              updateField('idade', e.target.value === '' ? '' : Number(e.target.value))
            }
            className={`${inputBase} ${errors.idade ? errorClass : ''} max-w-[120px]`}
            placeholder="25"
            min={18}
          />
          {renderError('idade')}
        </div>
      </div>
    )
  }

  function renderStep2() {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display text-gold-400 mb-6">Intencao</h3>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            O que mais te trouxe ate aqui? *
          </label>
          <textarea
            value={formData.motivacao}
            onChange={(e) => updateField('motivacao', e.target.value)}
            className={`${inputBase} min-h-[100px] resize-y ${errors.motivacao ? errorClass : ''}`}
            placeholder="Conte-nos o que motivou voce..."
          />
          {renderError('motivacao')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-2">
            Voce esta buscando: *
          </label>
          <div className="space-y-2">
            {buscandoOptions.map((option) => (
              <label
                key={option}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <div
                  className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                    formData.buscando.includes(option)
                      ? 'bg-gold-400 border-gold-400'
                      : 'border-dark-200 bg-dark-600 group-hover:border-gold-400/50'
                  }`}
                >
                  {formData.buscando.includes(option) && (
                    <svg
                      className="w-3 h-3 text-dark-800"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-white/80 font-sans text-sm">{option}</span>
              </label>
            ))}
          </div>
          {renderError('buscando')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-2">
            Ja participou de algum caminho semelhante? *
          </label>
          <div className="flex gap-6">
            {(['sim', 'nao'] as const).map((val) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer group">
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    formData.experienciaAnterior === val
                      ? 'border-gold-400'
                      : 'border-dark-200 group-hover:border-gold-400/50'
                  }`}
                >
                  {formData.experienciaAnterior === val && (
                    <div className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                  )}
                </div>
                <span className="text-white/80 font-sans text-sm capitalize">
                  {val === 'nao' ? 'Nao' : 'Sim'}
                </span>
              </label>
            ))}
          </div>
          {renderError('experienciaAnterior')}

          <AnimatePresence>
            {formData.experienciaAnterior === 'sim' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <textarea
                  value={formData.experienciaDetalhe}
                  onChange={(e) => updateField('experienciaDetalhe', e.target.value)}
                  className={`${inputBase} min-h-[80px] resize-y mt-3`}
                  placeholder="Conte-nos sobre sua experiencia..."
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    )
  }

  function renderStep3() {
    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display text-gold-400 mb-6">Maturidade Interna</h3>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            Por que voce sente que esse caminho pode ser importante para voce? *
          </label>
          <textarea
            value={formData.importancia}
            onChange={(e) => updateField('importancia', e.target.value)}
            className={`${inputBase} min-h-[100px] resize-y ${errors.importancia ? errorClass : ''}`}
            placeholder="Reflita e compartilhe..."
          />
          {renderError('importancia')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-1.5">
            O que voce sente que precisa reorganizar hoje? *
          </label>
          <textarea
            value={formData.reorganizar}
            onChange={(e) => updateField('reorganizar', e.target.value)}
            className={`${inputBase} min-h-[100px] resize-y ${errors.reorganizar ? errorClass : ''}`}
            placeholder="O que precisa de atencao na sua vida..."
          />
          {renderError('reorganizar')}
        </div>

        <div>
          <label className="block text-sm text-gold-400/70 font-sans mb-2">
            Esta disposto a passar por um processo gradual e seletivo? *
          </label>
          <div className="flex gap-6">
            {(['sim', 'nao'] as const).map((val) => (
              <label key={val} className="flex items-center gap-2 cursor-pointer group">
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                    formData.dispostoProcesso === val
                      ? 'border-gold-400'
                      : 'border-dark-200 group-hover:border-gold-400/50'
                  }`}
                >
                  {formData.dispostoProcesso === val && (
                    <div className="w-2.5 h-2.5 rounded-full bg-gold-400" />
                  )}
                </div>
                <span className="text-white/80 font-sans text-sm capitalize">
                  {val === 'nao' ? 'Nao' : 'Sim'}
                </span>
              </label>
            ))}
          </div>
          {renderError('dispostoProcesso')}
        </div>
      </div>
    )
  }

  function renderStep4() {
    const checkboxes: { key: keyof FormData; label: string }[] = [
      { key: 'aceite1', label: 'Compreendo que a entrada depende de analise' },
      { key: 'aceite2', label: 'Compreendo que nem todos os candidatos avancam' },
      {
        key: 'aceite3',
        label: 'Compreendo que a jornada possui disciplina e progressao',
      },
      {
        key: 'aceite4',
        label: 'Compreendo que a proposta nao e entretenimento espiritual',
      },
    ]

    return (
      <div className="space-y-6">
        <h3 className="text-xl font-display text-gold-400 mb-2">Ciencia e Compromisso</h3>
        <p className="text-white/50 font-sans text-sm mb-6">
          Antes de enviar, confirme que compreende os termos abaixo:
        </p>

        <div className="space-y-4">
          {checkboxes.map(({ key, label }) => (
            <label key={key} className="flex items-start gap-3 cursor-pointer group">
              <div
                className={`w-5 h-5 mt-0.5 rounded border flex-shrink-0 flex items-center justify-center transition-colors ${
                  formData[key]
                    ? 'bg-gold-400 border-gold-400'
                    : `border-dark-200 bg-dark-600 group-hover:border-gold-400/50 ${
                        errors[key] ? 'border-red-500/60' : ''
                      }`
                }`}
                onClick={() => updateField(key, !formData[key] as FormData[typeof key])}
              >
                {formData[key] && (
                  <svg
                    className="w-3 h-3 text-dark-800"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-white/80 font-sans text-sm leading-relaxed">{label}</span>
            </label>
          ))}
        </div>

        {(errors.aceite1 || errors.aceite2 || errors.aceite3 || errors.aceite4) && (
          <p className="text-sm text-red-400 font-sans">
            Voce deve aceitar todos os termos para continuar.
          </p>
        )}

        {errors.submit && (
          <p className="text-sm text-red-400 font-sans mt-4">{errors.submit}</p>
        )}
      </div>
    )
  }

  const stepRenderers = [renderStep1, renderStep2, renderStep3, renderStep4]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col bg-dark-800 border border-gold-400/20 rounded-2xl shadow-gold-lg overflow-hidden"
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {/* Progress bar */}
            <div className="h-1 bg-dark-600 w-full">
              <motion.div
                className="h-full bg-gradient-to-r from-gold-500 to-gold-400"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              />
            </div>

            {/* Header */}
            <div className="px-6 pt-5 pb-4 flex items-center justify-between">
              {/* Step indicator */}
              <div className="flex items-center gap-0">
                {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                  <div key={i} className="flex items-center">
                    <div
                      className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                        i + 1 <= step
                          ? 'bg-gold-400'
                          : 'bg-dark-300 border border-dark-200'
                      }`}
                    />
                    {i < TOTAL_STEPS - 1 && (
                      <div
                        className={`w-8 h-px transition-colors duration-300 ${
                          i + 1 < step ? 'bg-gold-400' : 'bg-dark-300'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Close */}
              <button
                onClick={handleClose}
                className="text-white/40 hover:text-white transition-colors p-1"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form content */}
            <div className="px-6 pb-6 overflow-y-auto flex-1">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  {stepRenderers[step - 1]()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-dark-300 flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={handleBack}
                  className="px-5 py-2.5 text-sm font-sans text-white/60 hover:text-white transition-colors"
                >
                  Voltar
                </button>
              ) : (
                <div />
              )}

              {step < TOTAL_STEPS ? (
                <button
                  onClick={handleNext}
                  className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-dark-800 font-sans font-semibold text-sm rounded-lg transition-colors"
                >
                  Proximo
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="px-6 py-2.5 bg-gold-400 hover:bg-gold-500 text-dark-800 font-sans font-semibold text-sm rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting && (
                    <svg
                      className="animate-spin w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                      />
                    </svg>
                  )}
                  {isSubmitting ? 'Enviando...' : 'Enviar Entrevista'}
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
