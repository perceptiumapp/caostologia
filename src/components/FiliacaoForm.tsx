'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { ButtonPrimary, InputText, Select, Container } from '@/components'
import MaskedInput from '@/components/MaskedInput'
// import ReCaptchaEnterprise from '@/components/ReCaptchaEnterprise' // Temporariamente desabilitado
import type { SelectOption } from '@/components'
import { apiClient } from '@/lib/api-client'
import { isValidCPF, isValidPhone, isValidCEP, isValidEmail } from '@/lib/masks'
import { ESTADOS_BR } from '@/lib/constants'

interface SuccessData {
  candidaturaId: string
  nome: string
}

interface DuplicidadeData {
  tipo: 'email' | 'cpf' | 'ambos'
  status?: string
  dataEnvio?: string
}

export default function FiliacaoForm() {
  const router = useRouter()
  const [showSuccess, setShowSuccess] = useState(false)
  const [successData, setSuccessData] = useState<SuccessData | null>(null)
  const [showDuplicidade, setShowDuplicidade] = useState(false)
  const [duplicidadeData, setDuplicidadeData] = useState<DuplicidadeData | null>(null)
  const [formData, setFormData] = useState({
    nome: '',
    ultimoNome: '',
    telefone: '',
    email: '',
    cpf: '',
    dataNascimento: '',
    cidadeIniciacao: '',
    endereco: '',
    complemento: '',
    cidade: '',
    estado: '',
    cep: '',
    dependentesMenores: '',
    ordemTradicional: '',
    ordemTradicionalQuais: '',
    disposicaoEstudar: '',
    proponhoPraticar: '',
    acreditaDeus: '',
    respeitaDiversidade: '',
    respeitaLeis: '',
    comprometoEstatutos: '',
    compreendoConhecimento: '',
    entendimentoTaxa: '',
    reacaoDesafios: '',
    valorizaJornada: '',
    lidaInformacoes: '',
    qualidadesIdentifica: '',
    comoConheceu: '',
    indicadoPor: '',
    fotoPerfil: null as File | null,
    aceitaLGPD: false,
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  // const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null) // Temporariamente desabilitado

  const handleChange = (field: string, value: string | boolean | File) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleChange('fotoPerfil', file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validação com máscaras
    const newErrors: Record<string, string> = {}
    
    if (!formData.nome) newErrors.nome = 'Nome é obrigatório'
    if (!formData.ultimoNome) newErrors.ultimoNome = 'Último nome é obrigatório'
    
    if (!formData.email) {
      newErrors.email = 'Email é obrigatório'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email inválido'
    }
    
    if (!formData.telefone) {
      newErrors.telefone = 'Telefone é obrigatório'
    } else if (!isValidPhone(formData.telefone)) {
      newErrors.telefone = 'Telefone inválido'
    }
    
    if (!formData.cpf) {
      newErrors.cpf = 'CPF é obrigatório'
    } else if (!isValidCPF(formData.cpf)) {
      newErrors.cpf = 'CPF inválido'
    }
    
    if (!formData.dataNascimento) newErrors.dataNascimento = 'Data de nascimento é obrigatória'
    if (!formData.cidadeIniciacao) newErrors.cidadeIniciacao = 'Por favor, selecione o local desejado para fazer o Princípio 1'
    if (!formData.endereco) newErrors.endereco = 'Endereço é obrigatório'
    if (!formData.cidade) newErrors.cidade = 'Cidade é obrigatória'
    if (!formData.estado) newErrors.estado = 'Estado é obrigatório'
    
    if (!formData.cep) {
      newErrors.cep = 'CEP é obrigatório'
    } else if (!isValidCEP(formData.cep)) {
      newErrors.cep = 'CEP inválido'
    }
    if (!formData.dependentesMenores) newErrors.dependentesMenores = 'Esta pergunta é obrigatória'
    if (!formData.ordemTradicional) newErrors.ordemTradicional = 'Esta pergunta é obrigatória'
    if (!formData.disposicaoEstudar) newErrors.disposicaoEstudar = 'Esta pergunta é obrigatória'
    if (!formData.proponhoPraticar) newErrors.proponhoPraticar = 'Esta pergunta é obrigatória'
    if (!formData.acreditaDeus) newErrors.acreditaDeus = 'Esta pergunta é obrigatória'
    if (!formData.respeitaDiversidade) newErrors.respeitaDiversidade = 'Esta pergunta é obrigatória'
    if (!formData.respeitaLeis) newErrors.respeitaLeis = 'Esta pergunta é obrigatória'
    if (!formData.comprometoEstatutos) newErrors.comprometoEstatutos = 'Esta pergunta é obrigatória'
    if (!formData.compreendoConhecimento) newErrors.compreendoConhecimento = 'Esta pergunta é obrigatória'
    if (!formData.entendimentoTaxa) newErrors.entendimentoTaxa = 'Esta pergunta é obrigatória'
    if (!formData.reacaoDesafios) newErrors.reacaoDesafios = 'Esta pergunta é obrigatória'
    if (!formData.valorizaJornada) newErrors.valorizaJornada = 'Esta pergunta é obrigatória'
    if (!formData.lidaInformacoes) newErrors.lidaInformacoes = 'Esta pergunta é obrigatória'
    if (!formData.qualidadesIdentifica) newErrors.qualidadesIdentifica = 'Esta pergunta é obrigatória'
    if (!formData.comoConheceu) newErrors.comoConheceu = 'Esta pergunta é obrigatória'
    if (formData.comoConheceu === 'indicacao' && !formData.indicadoPor) {
      newErrors.indicadoPor = 'Por favor, informe o nome de quem indicou'
    }
    if (!formData.aceitaLGPD) newErrors.aceitaLGPD = 'Você deve aceitar os termos da LGPD'
    // if (!recaptchaToken) newErrors.recaptcha = 'Por favor, confirme que você não é um robô' // Temporariamente desabilitado

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsSubmitting(false)
      return
    }

    try {
      // Verificação reCAPTCHA temporariamente desabilitada
      // const recaptchaResponse = await fetch('/api/recaptcha/verify', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ token: recaptchaToken }),
      // })
      // 
      // const recaptchaResult = await recaptchaResponse.json()
      // 
      // if (!recaptchaResult.success) {
      //   setErrors({ recaptcha: 'Verificação de segurança falhou. Tente novamente.' })
      //   setRecaptchaToken(null)
      //   setIsSubmitting(false)
      //   return
      // }

      // Upload da foto de perfil (se houver)
      let fotoPerfilUrl: string | undefined = undefined
      if (formData.fotoPerfil) {
        try {
          const tempId = `TEMP-${Date.now()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`
          const uploadFormData = new FormData()
          uploadFormData.append('file', formData.fotoPerfil)
          uploadFormData.append('candidaturaId', tempId)
          
          const uploadResponse = await fetch('/api/upload/photo', {
            method: 'POST',
            body: uploadFormData,
          })
          
          const uploadResult = await uploadResponse.json()
          if (uploadResult.success && uploadResult.url) {
            fotoPerfilUrl = uploadResult.url
            console.log('✅ Foto enviada:', fotoPerfilUrl)
          } else {
            console.warn('⚠️ Erro ao enviar foto:', uploadResult.error)
          }
        } catch (uploadError) {
          console.error('❌ Erro no upload da foto:', uploadError)
          // Continua sem a foto
        }
      }

      // Preparar dados para envio no formato esperado pela API
      const dadosParaEnvio = {
        dadosPessoais: {
          nome: formData.nome,
          ultimoNome: formData.ultimoNome,
          email: formData.email,
          telefone: formData.telefone,
          cpf: formData.cpf,
          dataNascimento: formData.dataNascimento,
          cidadeIniciacao: formData.cidadeIniciacao,
          endereco: formData.endereco,
          complemento: formData.complemento || undefined,
          cidade: formData.cidade,
          estado: formData.estado,
          cep: formData.cep,
        },
        perguntas: {
          dependentesMenores: formData.dependentesMenores,
          ordemTradicional: formData.ordemTradicional,
          ordemTradicionalQuais: formData.ordemTradicionalQuais || undefined,
          disposicaoEstudar: formData.disposicaoEstudar,
          proponhoPraticar: formData.proponhoPraticar,
          acreditaDeus: formData.acreditaDeus,
          respeitaDiversidade: formData.respeitaDiversidade,
          respeitaLeis: formData.respeitaLeis,
          comprometoEstatutos: formData.comprometoEstatutos,
          compreendoConhecimento: formData.compreendoConhecimento,
          entendimentoTaxa: formData.entendimentoTaxa,
          reacaoDesafios: formData.reacaoDesafios,
          valorizaJornada: formData.valorizaJornada,
          lidaInformacoes: formData.lidaInformacoes,
          qualidadesIdentifica: formData.qualidadesIdentifica,
          comoConheceu: formData.comoConheceu,
          indicadoPor: formData.comoConheceu === 'indicacao' ? formData.indicadoPor : undefined,
          aceitaLGPD: formData.aceitaLGPD,
        },
        fotoPerfilUrl,
      }

      const response = await apiClient.submitFiliacao(dadosParaEnvio)

      if (response.success) {
        // Mostrar modal de sucesso
        setSuccessData({
          candidaturaId: response.data?.candidaturaId || '',
          nome: formData.nome,
        })
        setShowSuccess(true)
        // Resetar formulário
        setFormData({
          nome: '',
          ultimoNome: '',
          telefone: '',
          email: '',
          cpf: '',
          dataNascimento: '',
          cidadeIniciacao: '',
          endereco: '',
          complemento: '',
          cidade: '',
          estado: '',
          cep: '',
          dependentesMenores: '',
          ordemTradicional: '',
          ordemTradicionalQuais: '',
          disposicaoEstudar: '',
          proponhoPraticar: '',
          acreditaDeus: '',
          respeitaDiversidade: '',
          respeitaLeis: '',
          comprometoEstatutos: '',
          compreendoConhecimento: '',
          entendimentoTaxa: '',
          reacaoDesafios: '',
          valorizaJornada: '',
          lidaInformacoes: '',
          qualidadesIdentifica: '',
          comoConheceu: '',
          indicadoPor: '',
          fotoPerfil: null,
          aceitaLGPD: false,
        })
        setErrors({})
      } else {
        // Verificar se é erro de duplicidade
        if (response.error === 'DUPLICIDADE') {
          setDuplicidadeData({
            tipo: response.duplicidade?.tipo || 'email',
            status: response.duplicidade?.status,
            dataEnvio: response.duplicidade?.dataEnvio
          })
          setShowDuplicidade(true)
        } else {
          // Tratar outros erros da API
          if (response.details) {
            const apiErrors: Record<string, string> = {}
            response.details.forEach((detail: { field: string; message: string }) => {
              apiErrors[detail.field] = detail.message
            })
            setErrors(apiErrors)
          }
          setErrors(prev => ({
            ...prev,
            _form: response.message || 'Erro ao enviar entrevista. Verifique os campos e tente novamente.'
          }))
          // Scroll para o topo para ver o erro
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }
      }
    } catch (error) {
      console.error('Erro ao enviar formulário:', error)
      setErrors(prev => ({
        ...prev,
        _form: 'Erro de conexão. Verifique sua internet e tente novamente.'
      }))
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const opcoesSimNao: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim' },
    { value: 'nao', label: 'Não' },
  ]

  const opcoesDisposicao: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'totalmente', label: 'Sim, desejo aprofundar meu conhecimento e aplicá-lo na minha jornada pessoal.' },
    { value: 'parcialmente', label: 'Parcialmente, tenho interesse, mas ainda estou avaliando meu compromisso.' },
    { value: 'nao', label: 'Não, estou apenas curioso sobre a Ordem.' },
  ]

  const opcoesProponho: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, estou comprometido a praticar e aplicar os ensinamentos no meu dia a dia.' },
    { value: 'parcialmente', label: 'Parcialmente, pretendo tentar, mas não sei se conseguirei seguir todas as práticas.' },
    { value: 'nao', label: 'Não, prefiro apenas estudar sem aplicação prática.' },
  ]

  const opcoesAcredita: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, acredito em uma força maior que rege o universo.' },
    { value: 'parcialmente', label: 'Parcialmente, não tenho certeza, mas estou aberto a explorar essa perspectiva.' },
    { value: 'nao', label: 'Não, sou cético em relação a qualquer conceito de divindade.' },
  ]

  const opcoesRespeita: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, valorizo a diversidade e aprendo com diferentes perspectivas.' },
    { value: 'parcialmente', label: 'Parcialmente, tenho dificuldades com algumas diferenças, mas tento respeitar.' },
    { value: 'nao', label: 'Não, acredito que algumas crenças e estilos de vida estão errados.' },
  ]

  const opcoesLeis: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, compreendo a importância da ordem e da legalidade.' },
    { value: 'parcialmente', label: 'Parcialmente, geralmente sigo as leis, mas há exceções em que questiono.' },
    { value: 'nao', label: 'Não, acredito que as leis muitas vezes são injustas e não precisam ser seguidas.' },
  ]

  const opcoesEstatutos: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, respeito e aceito as diretrizes como fundamentais para a minha jornada.' },
    { value: 'parcialmente', label: 'Parcialmente, leio e sigo o que faz sentido para mim, mas tenho questionamentos.' },
    { value: 'nao', label: 'Não, prefiro ter liberdade total sem normas rígidas.' },
  ]

  const opcoesConhecimento: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, entendo que esse conhecimento deve ser protegido e compartilhado apenas com os preparados.' },
    { value: 'parcialmente', label: 'Parcialmente, acredito que algumas informações podem ser abertas ao público.' },
    { value: 'nao', label: 'Não, acho que todo conhecimento deve ser livre para todos.' },
  ]

  const opcoesTaxa: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'sim', label: 'Sim, compreendo que este valor é necessário para a manutenção da Ordem.' },
    { value: 'parcialmente', label: 'Parcialmente, tenho dificuldades financeiras, mas gostaria de encontrar uma solução para pagar.' },
  ]

  const opcoesReacao: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'persisto', label: 'Persisto e busco aprender com as dificuldades.' },
    { value: 'analiso', label: 'Analiso a situação antes de agir.' },
    { value: 'evito', label: 'Tento evitar situações complicadas.' },
  ]

  const opcoesValoriza: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'autoconhecimento', label: 'Autoconhecimento e evolução pessoal.' },
    { value: 'tradicao', label: 'Tradição e rituais.' },
    { value: 'conexao', label: 'Conexão com o universo e energias superiores.' },
  ]

  const opcoesLida: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'pesquiso', label: 'Pesquiso profundamente antes de tirar conclusões.' },
    { value: 'aceito', label: 'Aceito com mente aberta e me adapto.' },
    { value: 'resistencio', label: 'Tenho resistência inicial, mas avalio depois.' },
  ]

  const opcoesQualidades: SelectOption[] = [
    { value: '', label: 'Selecione', disabled: true },
    { value: 'determinacao', label: 'Determinação e persistência.' },
    { value: 'paciencia', label: 'Paciência e reflexão.' },
    { value: 'criatividade', label: 'Criatividade e inovação.' },
  ]

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
      {/* Modal de Sucesso */}
      {showSuccess && successData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowSuccess(false)}
          />
          
          {/* Modal */}
          <div className="relative bg-[#141416] border border-[#C6A15B]/15 rounded-2xl p-8 max-w-lg w-full mx-auto shadow-2xl">
            {/* Ícone de sucesso */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#C6A15B]/10 border-2 border-[#C6A15B]/40 flex items-center justify-center">
              <svg className="w-10 h-10 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>

            {/* Título */}
            <h2 className="text-2xl md:text-3xl font-display text-[#F3EAD8] text-center mb-4">
              Entrevista Enviada com Sucesso!
            </h2>

            {/* Mensagem personalizada */}
            <div className="text-center mb-6">
              <p className="text-[#F3EAD8]/90 text-lg mb-4">
                Prezado(a) <strong className="text-[#C6A15B]">{successData.nome}</strong>,
              </p>
              <p className="text-[#A7A29A] leading-relaxed">
                Sua entrevista de filiação foi recebida e será analisada por nossa equipe. 
                Em breve entraremos em contato através do email informado.
              </p>
            </div>

            {/* ID da candidatura */}
            <div className="bg-[#0B0B0D] border border-[#C6A15B]/15 rounded-lg p-4 mb-6">
              <p className="text-[#A7A29A]/70 text-sm text-center mb-1">Protocolo de Acompanhamento</p>
              <p className="text-[#C6A15B] font-mono text-center text-lg font-semibold">
                {successData.candidaturaId}
              </p>
            </div>

            {/* Próximos passos */}
            <div className="bg-[#0B0B0D] border border-[#C6A15B]/10 rounded-lg p-4 mb-6">
              <h3 className="text-[#C6A15B] font-semibold mb-3 flex items-center gap-2">
                Próximos Passos
              </h3>
              <ul className="text-[#A7A29A] text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">1.</span>
                  <span>Sua entrevista será analisada pela equipe da Ordem</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">2.</span>
                  <span>Você receberá um email com o resultado da avaliação</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">3.</span>
                  <span>Se aprovado(a), receberá instruções para a matrícula</span>
                </li>
              </ul>
            </div>

            {/* Botão fechar */}
            <div className="text-center">
              <button
                onClick={() => {
                  setShowSuccess(false)
                  router.push('/')
                }}
                className="px-8 py-3 border border-[#C6A15B] text-[#C6A15B] font-semibold hover:bg-[#C6A15B]/10 transition-all"
              >
                Entendido
              </button>
            </div>

            {/* Nota */}
            <p className="text-[#A7A29A]/50 text-xs text-center mt-4">
              Guarde o número do protocolo para acompanhamento.
            </p>
          </div>
        </div>
      )}

      {/* Modal de Duplicidade */}
      {showDuplicidade && duplicidadeData && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Overlay */}
          <div 
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowDuplicidade(false)}
          />
          
          {/* Modal */}
          <div className="relative bg-[#141416] border border-amber-500/30 rounded-2xl p-8 max-w-lg w-full mx-auto shadow-2xl">
            {/* Ícone de aviso */}
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-amber-900/20 border-2 border-amber-500/40 flex items-center justify-center">
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>

            {/* Título */}
            <h2 className="text-2xl md:text-3xl font-display text-[#F3EAD8] text-center mb-4">
              Entrevista Já Registrada
            </h2>

            {/* Mensagem */}
            <div className="text-center mb-6">
              <p className="text-[#A7A29A] text-lg mb-4">
                {duplicidadeData.tipo === 'ambos' 
                  ? 'Já existe uma entrevista registrada com este email e CPF.'
                  : duplicidadeData.tipo === 'email'
                    ? 'Já existe uma entrevista registrada com este email.'
                    : 'Já existe uma entrevista registrada com este CPF.'
                }
              </p>
              <p className="text-[#A7A29A]/80 leading-relaxed">
                Sua entrevista já foi enviada anteriormente e está em análise pela nossa equipe.
                Por favor, aguarde o contato através do email informado.
              </p>
            </div>

            {/* Status da entrevista anterior */}
            {duplicidadeData.status && (
              <div className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-4 mb-6">
                <p className="text-[#A7A29A]/70 text-sm text-center mb-1">Status da sua Entrevista</p>
                <p className={`font-semibold text-center text-lg ${
                  duplicidadeData.status === 'aprovado' ? 'text-green-600' :
                  duplicidadeData.status === 'rejeitado' ? 'text-red-600' : 'text-amber-600'
                }`}>
                  {duplicidadeData.status === 'aprovado' ? '✓ Aprovada' :
                   duplicidadeData.status === 'rejeitado' ? '✗ Não Aprovada' :
                   duplicidadeData.status === 'pendente' ? '⏳ Em Análise' : duplicidadeData.status}
                </p>
                {duplicidadeData.dataEnvio && (
                  <p className="text-[#A7A29A]/50 text-xs text-center mt-2">
                    Enviada em: {new Date(duplicidadeData.dataEnvio).toLocaleDateString('pt-BR')}
                  </p>
                )}
              </div>
            )}

            {/* Informação adicional */}
            <div className="bg-[#0B0B0D] border border-[#C6A15B]/10 rounded-lg p-4 mb-6">
              <h3 className="text-[#C6A15B] font-semibold mb-3 flex items-center gap-2">
                O que fazer?
              </h3>
              <ul className="text-[#A7A29A] text-sm space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">•</span>
                  <span>Aguarde nosso contato através do email cadastrado</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">•</span>
                  <span>Se aprovado(a), você receberá instruções para a matrícula</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#C6A15B]/70 mt-1">•</span>
                  <span>Em caso de dúvidas, entre em contato conosco</span>
                </li>
              </ul>
            </div>

            {/* Botões */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => {
                  setShowDuplicidade(false)
                  router.push('/contato')
                }}
                className="px-6 py-3 border border-[#C6A15B]/40 text-[#C6A15B] font-semibold hover:bg-[#C6A15B]/10 transition-all"
              >
                Falar Conosco
              </button>
              <button
                onClick={() => {
                  setShowDuplicidade(false)
                  router.push('/')
                }}
                className="px-8 py-3 border border-[#C6A15B] text-[#C6A15B] font-semibold hover:bg-[#C6A15B]/10 transition-all"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
      
      <Container className="py-12 md:py-16 pt-28">
        {/* Header */}
        <div className="text-center mb-12">
          <Image 
            src="/images/shared/simbolo-gold.png" 
            alt="Caostologia"
            width={64}
            height={64}
            className="w-16 h-16 mx-auto mb-4"
          />
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C6A15B]/30" />
            <div className="w-2 h-2 rounded-full bg-[#C6A15B]/30" />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C6A15B]/30" />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-display text-[#F3EAD8] mb-3">
            Entrevista de Filiação
          </h1>
          <p className="text-[#A7A29A] text-lg">Caostologia</p>
        </div>

        <div className="border border-[#C6A15B]/10 p-6 md:p-10 relative" style={{ backgroundColor: '#141416' }}>
          {/* Cantos decorativos */}
          <div className="absolute top-0 left-0 w-12 h-12 border-l-2 border-t-2 border-[#C6A15B]/20" />
          <div className="absolute top-0 right-0 w-12 h-12 border-r-2 border-t-2 border-[#C6A15B]/20" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-l-2 border-b-2 border-[#C6A15B]/20" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-r-2 border-b-2 border-[#C6A15B]/20" />

          {/* Mensagem de erro geral */}
          {errors._form && (
            <div className="mb-8 p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <div>
                  <p className="text-red-400 font-semibold">Erro ao enviar</p>
                  <p className="text-red-400/80 text-sm mt-1">{errors._form}</p>
                </div>
              </div>
            </div>
          )}

          {/* Formulário */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Dados Pessoais */}
            <div className="bg-[#0B0B0D] border border-[#C6A15B]/10 rounded-xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl text-[#C6A15B]"></span>
                <h2 className="text-2xl font-display text-[#F3EAD8]">Dados Pessoais</h2>
              </div>

              {/* Foto de Perfil - Destaque */}
              <div className="mb-8 flex flex-col items-center">
                <label className="block text-sm font-semibold text-[#F3EAD8]/80 mb-4 text-center">
                  Foto de Perfil (3x4)
                </label>
                
                <div className="relative">
                  {/* Preview da Foto */}
                  <div className="w-40 h-52 border-2 border-[#C6A15B]/30 rounded-lg overflow-hidden bg-[#0B0B0D]">
                    {formData.fotoPerfil ? (
                      <Image
                        src={URL.createObjectURL(formData.fotoPerfil)}
                        alt="Preview"
                        width={160}
                        height={208}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#A7A29A]/50">
                        <svg className="w-16 h-16 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                        <p className="text-xs text-center px-4">Clique para adicionar foto</p>
                      </div>
                    )}
                  </div>

                  {/* Input File */}
                  <input
                    type="file"
                    accept="image/jpeg,image/jpg,image/png"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    id="foto-perfil"
                  />
                </div>

                {/* Botão para trocar/remover */}
                {formData.fotoPerfil && (
                  <button
                    type="button"
                    onClick={() => handleChange('fotoPerfil', null as any)}
                    className="mt-3 text-sm text-red-600 hover:text-red-700 underline"
                  >
                    Remover foto
                  </button>
                )}

                <p className="mt-3 text-xs text-[#A7A29A]/50 text-center max-w-sm">
                  Foto tipo documento (3x4), formato JPG ou PNG, máximo 5MB
                </p>
              </div>

              {/* Divisor */}
              <div className="mb-6 border-t border-[#C6A15B]/10" />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputText
                  label="Nome"
                  value={formData.nome}
                  onChange={(e) => handleChange('nome', e.target.value)}
                  error={errors.nome}
                  autoComplete="given-name"
                  variant="dark"
                  required
                />
                <InputText
                  label="Último Nome"
                  value={formData.ultimoNome}
                  onChange={(e) => handleChange('ultimoNome', e.target.value)}
                  error={errors.ultimoNome}
                  autoComplete="family-name"
                  variant="dark"
                  required
                />
                <MaskedInput
                  label="Telefone"
                  mask="phone"
                  value={formData.telefone}
                  onChange={(value) => handleChange('telefone', value)}
                  error={errors.telefone}
                  showValidation
                  variant="dark"
                  required
                />
                <MaskedInput
                  label="Email"
                  mask="email"
                  value={formData.email}
                  onChange={(value) => handleChange('email', value)}
                  error={errors.email}
                  showValidation
                  variant="dark"
                  required
                />
                <MaskedInput
                  label="CPF"
                  mask="cpf"
                  value={formData.cpf}
                  onChange={(value) => handleChange('cpf', value)}
                  error={errors.cpf}
                  showValidation
                  variant="dark"
                  required
                />
                <InputText
                  label="Data de Nascimento"
                  type="date"
                  value={formData.dataNascimento}
                  onChange={(e) => handleChange('dataNascimento', e.target.value)}
                  error={errors.dataNascimento}
                  variant="dark"
                  required
                />
              </div>

              {/* Qual local deseja fazer o princípio 1? */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-[#F3EAD8]/80 mb-2">
                  Qual local deseja fazer o princípio 1? <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.cidadeIniciacao}
                  onChange={(e) => handleChange('cidadeIniciacao', e.target.value)}
                  className={`w-full px-4 py-3 bg-[#0B0B0D] border rounded-lg text-[#F3EAD8] focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40 ${
                    errors.cidadeIniciacao
                      ? 'border-red-500 focus:ring-red-400'
                      : 'border-[#C6A15B]/15'
                  }`}
                  required
                >
                  <option value="">Selecione o local</option>
                  <option value="brasilia">Brasília - DF</option>
                  <option value="sao_paulo">São Paulo - SP</option>
                  <option value="goiania">Goiânia - GO</option>
                </select>
                {errors.cidadeIniciacao && (
                  <p className="mt-2 text-sm text-red-600">{errors.cidadeIniciacao}</p>
                )}
                <p className="mt-1 text-xs text-[#A7A29A]/50">
                  Local onde deseja realizar o curso de iniciação de 3 dias
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6">
                <InputText
                  label="Endereço"
                  value={formData.endereco}
                  onChange={(e) => handleChange('endereco', e.target.value)}
                  error={errors.endereco}
                  autoComplete="street-address"
                  className="md:col-span-2"
                  variant="dark"
                  required
                />
                <InputText
                  label="Complemento"
                  value={formData.complemento}
                  onChange={(e) => handleChange('complemento', e.target.value)}
                  error={errors.complemento}
                  variant="dark"
                />
                <InputText
                  label="Cidade"
                  value={formData.cidade}
                  onChange={(e) => handleChange('cidade', e.target.value)}
                  error={errors.cidade}
                  autoComplete="address-level2"
                  variant="dark"
                  required
                />
                <Select
                  label="Estado"
                  options={[...ESTADOS_BR]}
                  value={formData.estado}
                  onChange={(e) => handleChange('estado', e.target.value)}
                  error={errors.estado}
                  variant="dark"
                  required
                />
                <MaskedInput
                  label="CEP"
                  mask="cep"
                  value={formData.cep}
                  onChange={(value) => handleChange('cep', value)}
                  error={errors.cep}
                  showValidation
                  variant="dark"
                  required
                />
              </div>
            </div>

            {/* Perguntas da Entrevista */}
            <div className="bg-[#0B0B0D] border border-[#C6A15B]/10 rounded-xl p-6 md:p-8 space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl text-[#C6A15B]"></span>
                <h2 className="text-2xl font-display text-[#F3EAD8]">Perguntas da Entrevista</h2>
              </div>

              <Select
                label="Possui dependentes menores?"
                options={opcoesSimNao}
                value={formData.dependentesMenores}
                onChange={(e) => handleChange('dependentesMenores', e.target.value)}
                error={errors.dependentesMenores}
                variant="dark"
                required
              />

              <Select
                label="Você já esteve ou está vinculado a alguma Ordem Tradicional, Iniciática ou prática religiosa? Se sim, quais?"
                options={opcoesSimNao}
                value={formData.ordemTradicional}
                onChange={(e) => handleChange('ordemTradicional', e.target.value)}
                error={errors.ordemTradicional}
                variant="dark"
                required
              />

              {formData.ordemTradicional === 'sim' && (
                <InputText
                  label="Se sim, quais?"
                  value={formData.ordemTradicionalQuais}
                  onChange={(e) => handleChange('ordemTradicionalQuais', e.target.value)}
                  error={errors.ordemTradicionalQuais}
                  variant="dark"
                />
              )}

              <Select
                label="Estou verdadeiramente disposto a estudar e praticar mediante os estudos que me serão entregues?"
                options={opcoesDisposicao}
                value={formData.disposicaoEstudar}
                onChange={(e) => handleChange('disposicaoEstudar', e.target.value)}
                error={errors.disposicaoEstudar}
                variant="dark"
                required
              />

              <Select
                label="Proponho-me a colocar em prática os exercícios e lições sugeridas?"
                options={opcoesProponho}
                value={formData.proponhoPraticar}
                onChange={(e) => handleChange('proponhoPraticar', e.target.value)}
                error={errors.proponhoPraticar}
                variant="dark"
                required
              />

              <Select
                label="Você acredita em Deus ou em um Ser Superior?"
                options={opcoesAcredita}
                value={formData.acreditaDeus}
                onChange={(e) => handleChange('acreditaDeus', e.target.value)}
                error={errors.acreditaDeus}
                variant="dark"
                required
              />

              <Select
                label="Respeito pessoas de diferentes cor, raça, religião, sexo ou pensamentos?"
                options={opcoesRespeita}
                value={formData.respeitaDiversidade}
                onChange={(e) => handleChange('respeitaDiversidade', e.target.value)}
                error={errors.respeitaDiversidade}
                variant="dark"
                required
              />

              <Select
                label="Respeito as leis do país em que vivo?"
                options={opcoesLeis}
                value={formData.respeitaLeis}
                onChange={(e) => handleChange('respeitaLeis', e.target.value)}
                error={errors.respeitaLeis}
                variant="dark"
                required
              />

              <Select
                label="Comprometo-me a observar os Estatutos, Manuais e outros documentos da Ordem?"
                options={opcoesEstatutos}
                value={formData.comprometoEstatutos}
                onChange={(e) => handleChange('comprometoEstatutos', e.target.value)}
                error={errors.comprometoEstatutos}
                variant="dark"
                required
              />

              <Select
                label="Compreendo que guardar e respeitar o conhecimento sagrado é um dever?"
                options={opcoesConhecimento}
                value={formData.compreendoConhecimento}
                onChange={(e) => handleChange('compreendoConhecimento', e.target.value)}
                error={errors.compreendoConhecimento}
                variant="dark"
                required
              />

              <Select
                label="Entendo que a taxa de matrícula iniciática é de R$ 497,00 e dá acesso aos 3 dias do primeiro curso?"
                options={opcoesTaxa}
                value={formData.entendimentoTaxa}
                onChange={(e) => handleChange('entendimentoTaxa', e.target.value)}
                error={errors.entendimentoTaxa}
                variant="dark"
                required
              />

              <Select
                label="Como você reage a desafios e obstáculos em sua vida?"
                options={opcoesReacao}
                value={formData.reacaoDesafios}
                onChange={(e) => handleChange('reacaoDesafios', e.target.value)}
                error={errors.reacaoDesafios}
                variant="dark"
                required
              />

              <Select
                label="O que você valoriza mais em sua jornada espiritual?"
                options={opcoesValoriza}
                value={formData.valorizaJornada}
                onChange={(e) => handleChange('valorizaJornada', e.target.value)}
                error={errors.valorizaJornada}
                variant="dark"
                required
              />

              <Select
                label="Como você lida com informações novas e desconhecidas?"
                options={opcoesLida}
                value={formData.lidaInformacoes}
                onChange={(e) => handleChange('lidaInformacoes', e.target.value)}
                error={errors.lidaInformacoes}
                variant="dark"
                required
              />

              <Select
                label="Qual dessas qualidades você mais se identifica?"
                options={opcoesQualidades}
                value={formData.qualidadesIdentifica}
                onChange={(e) => handleChange('qualidadesIdentifica', e.target.value)}
                error={errors.qualidadesIdentifica}
                variant="dark"
                required
              />

              {/* Como conheceu a Ordem */}
              <div className="space-y-4">
                <Select
                  label="Como conheceu a Caostologia?"
                  options={[
                    { value: '', label: 'Selecione uma opção' },
                    { value: 'facebook', label: 'Facebook' },
                    { value: 'instagram', label: 'Instagram' },
                    { value: 'youtube', label: 'YouTube' },
                    { value: 'google', label: 'Google (pesquisa)' },
                    { value: 'indicacao', label: 'Indicação de um amigo/membro' },
                    { value: 'outro', label: 'Outro' },
                  ]}
                  value={formData.comoConheceu}
                  onChange={(e) => handleChange('comoConheceu', e.target.value)}
                  error={errors.comoConheceu}
                  variant="dark"
                  required
                />

                {/* Campo condicional para indicação */}
                {formData.comoConheceu === 'indicacao' && (
                  <InputText
                    label="Nome de quem indicou"
                    value={formData.indicadoPor}
                    onChange={(e) => handleChange('indicadoPor', e.target.value)}
                    placeholder="Digite o nome completo de quem indicou"
                    error={errors.indicadoPor}
                    variant="dark"
                    required
                  />
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#F3EAD8]/80 mb-2">
                  Envie uma Foto de Perfil
                </label>
                <div className="flex items-center gap-4">
                  <label className="cursor-pointer">
                    <span className="inline-block px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#A7A29A] hover:bg-[#C6A15B]/10 transition-colors">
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
                  <span className="text-[#A7A29A]/60 text-sm">
                    {formData.fotoPerfil ? formData.fotoPerfil.name : 'Nenhum arquivo escolhido'}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#0B0B0D] rounded-lg border border-[#C6A15B]/15">
                <input
                  type="checkbox"
                  id="aceitaLGPD"
                  checked={formData.aceitaLGPD}
                  onChange={(e) => handleChange('aceitaLGPD', e.target.checked)}
                  className="mt-1 w-5 h-5 rounded border-[#C6A15B]/40 bg-[#0B0B0D] text-[#C6A15B] focus:ring-2 focus:ring-[#C6A15B]/20 cursor-pointer"
                  aria-required="true"
                />
                <label htmlFor="aceitaLGPD" className="text-[#A7A29A] text-sm cursor-pointer">
                  <strong className="text-[#F3EAD8]/80">Termos e Condições - LGPD</strong> Ao preencher este formulário, você autoriza a Caostologia a armazenar e processar seus dados pessoais para fins de análise de filiação. Seus dados serão protegidos conforme a LGPD.
                  <br />
                  <br />
                  Sim, eu Aceito os Termos e Condições da LGPD.
                </label>
              </div>
              {errors.aceitaLGPD && (
                <p className="text-sm text-red-600 ml-7" role="alert">
                  {errors.aceitaLGPD}
                </p>
              )}
            </div>

            {/* reCAPTCHA Enterprise - Temporariamente desabilitado */}
            {/* <div className="flex flex-col items-center">
              <ReCaptchaEnterprise 
                action="FILIACAO_FORM"
                onVerify={(token) => setRecaptchaToken(token)}
                onError={() => setRecaptchaToken(null)}
                useCheckbox={true}
              />
              {errors.recaptcha && (
                <p className="text-sm text-red-600 mt-2" role="alert">
                  {errors.recaptcha}
                </p>
              )}
            </div> */}

            {/* Botão de Envio */}
            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 border border-[#C6A15B] text-[#C6A15B] text-xs font-sans font-medium tracking-[0.15em] uppercase hover:bg-[#C6A15B]/10 hover:shadow-[0_0_30px_rgba(198,161,91,0.12)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Enviando...
                  </>
                ) : (
                  'Enviar Entrevista'
                )}
              </button>
            </div>
          </form>
        </div>
      </Container>
    </div>
  )
}
