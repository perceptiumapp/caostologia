export interface ApiResponse<T = unknown> {
  success: boolean
  message?: string
  data?: T
  error?: string
  details?: Array<{
    field: string
    message: string
    code: string
  }>
  duplicidade?: {
    tipo: 'email' | 'cpf' | 'ambos'
    status?: string
    dataEnvio?: string
  }
}

export interface SubmitFiliacaoResponse {
  candidaturaId: string
  submittedAt: string
}

export interface FiliacaoSubmitData {
  dadosPessoais: {
    nome: string
    ultimoNome: string
    email: string
    telefone: string
    cpf: string
    dataNascimento: string
    endereco: string
    complemento?: string
    cidade: string
    estado: string
    cep: string
  }
  perguntas: {
    dependentesMenores: string
    ordemTradicional: string
    ordemTradicionalQuais?: string
    disposicaoEstudar: string
    proponhoPraticar: string
    acreditaDeus: string
    respeitaDiversidade: string
    respeitaLeis: string
    comprometoEstatutos: string
    compreendoConhecimento: string
    entendimentoTaxa: string
    reacaoDesafios: string
    valorizaJornada: string
    lidaInformacoes: string
    qualidadesIdentifica: string
    aceitaLGPD: boolean
  }
}

/**
 * Cliente API para comunicação com o backend
 */
export class ApiClient {
  private baseUrl: string

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl
  }

  /**
   * Submete uma candidatura de filiação
   */
  async submitFiliacao(
    data: FiliacaoSubmitData
  ): Promise<ApiResponse<SubmitFiliacaoResponse>> {
    try {
      const response = await fetch(`${this.baseUrl}/api/candidates/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result: ApiResponse<SubmitFiliacaoResponse> = await response.json()

      if (!response.ok) {
        return {
          success: false,
          error: result.error || 'Erro ao enviar candidatura',
          details: result.details,
          message: result.message || 'Erro ao enviar candidatura',
          duplicidade: result.duplicidade,
        }
      }

      return result
    } catch (error) {
      console.error('Erro ao enviar candidatura:', error)
      return {
        success: false,
        error: 'Erro de conexão',
        message: 'Não foi possível conectar ao servidor. Verifique sua conexão.',
      }
    }
  }

  /**
   * Envia mensagem de contato
   */
  async sendContactMessage(data: {
    nome: string
    email: string
    assunto: string
    mensagem: string
  }): Promise<ApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/api/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      return await response.json()
    } catch (error) {
      console.error('Erro ao enviar mensagem:', error)
      return {
        success: false,
        error: 'Erro de conexão',
        message: 'Não foi possível enviar a mensagem.',
      }
    }
  }
}

// Instância padrão do cliente API
export const apiClient = new ApiClient()
