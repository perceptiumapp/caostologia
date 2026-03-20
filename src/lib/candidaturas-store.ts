/**
 * Store de Entrevistas
 * Em produção, usar um banco de dados (Supabase, MongoDB, etc.)
 * Por enquanto, armazenamos em memória com persistência em arquivo
 */

import { promises as fs } from 'fs'
import path from 'path'

export interface CandidaturaArmazenada {
  candidaturaId: string
  dataEnvio: string
  status: 'pendente' | 'aprovado' | 'rejeitado'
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
  respostas: {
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
    comoConheceu?: string
    indicadoPor?: string
  }
  scoring?: {
    status: string
    pontuacaoTotal: number
    pontuacaoMaxima: number
    percentual: number
  }
}

// Caminho do arquivo de armazenamento
const DATA_DIR = path.join(process.cwd(), 'data')
const CANDIDATURAS_FILE = path.join(DATA_DIR, 'candidaturas.json')

// Cache em memória
let candidaturasCache: CandidaturaArmazenada[] | null = null

/**
 * Garante que o diretório de dados existe
 */
async function ensureDataDir(): Promise<void> {
  try {
    await fs.access(DATA_DIR)
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true })
  }
}

/**
 * Carrega candidaturas do arquivo
 */
async function loadFromFile(): Promise<CandidaturaArmazenada[]> {
  try {
    await ensureDataDir()
    const data = await fs.readFile(CANDIDATURAS_FILE, 'utf-8')
    return JSON.parse(data)
  } catch {
    // Arquivo não existe ou erro de leitura
    return []
  }
}

/**
 * Salva candidaturas no arquivo
 */
async function saveToFile(candidaturas: CandidaturaArmazenada[]): Promise<void> {
  try {
    await ensureDataDir()
    await fs.writeFile(CANDIDATURAS_FILE, JSON.stringify(candidaturas, null, 2), 'utf-8')
  } catch (error) {
    console.error('Erro ao salvar entrevistas:', error)
  }
}

/**
 * Lista todas as candidaturas
 */
export async function listarCandidaturas(): Promise<CandidaturaArmazenada[]> {
  if (candidaturasCache === null) {
    candidaturasCache = await loadFromFile()
  }
  return candidaturasCache
}

/**
 * Busca uma candidatura pelo ID
 */
export async function buscarCandidatura(id: string): Promise<CandidaturaArmazenada | null> {
  const candidaturas = await listarCandidaturas()
  return candidaturas.find(c => c.candidaturaId === id) || null
}

/**
 * Adiciona uma nova candidatura
 */
export async function adicionarCandidatura(candidatura: CandidaturaArmazenada): Promise<void> {
  const candidaturas = await listarCandidaturas()
  
  // Verificar se já existe
  const existente = candidaturas.find(c => c.candidaturaId === candidatura.candidaturaId)
  if (existente) {
    throw new Error('Entrevista já existe')
  }
  
  candidaturas.unshift(candidatura) // Adiciona no início
  candidaturasCache = candidaturas
  await saveToFile(candidaturas)
}

/**
 * Atualiza o status de uma candidatura
 */
export async function atualizarStatusCandidatura(
  id: string, 
  status: 'pendente' | 'aprovado' | 'rejeitado'
): Promise<CandidaturaArmazenada | null> {
  const candidaturas = await listarCandidaturas()
  const index = candidaturas.findIndex(c => c.candidaturaId === id)
  
  if (index === -1) {
    return null
  }
  
  candidaturas[index].status = status
  candidaturasCache = candidaturas
  await saveToFile(candidaturas)
  
  return candidaturas[index]
}

/**
 * Lista candidaturas por status
 */
export async function listarCandidaturasPorStatus(
  status: 'pendente' | 'aprovado' | 'rejeitado'
): Promise<CandidaturaArmazenada[]> {
  const candidaturas = await listarCandidaturas()
  return candidaturas.filter(c => c.status === status)
}

/**
 * Limpa o cache (útil para testes)
 */
export function limparCache(): void {
  candidaturasCache = null
}
