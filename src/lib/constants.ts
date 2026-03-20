/**
 * CONSTANTES - CAOSTOLOGIA
 * ======================
 */

/**
 * Estados brasileiros
 */
export const ESTADOS_BR = [
  { value: '', label: 'Selecione', disabled: true },
  { value: 'AC', label: 'Acre' },
  { value: 'AL', label: 'Alagoas' },
  { value: 'AP', label: 'Amapá' },
  { value: 'AM', label: 'Amazonas' },
  { value: 'BA', label: 'Bahia' },
  { value: 'CE', label: 'Ceará' },
  { value: 'DF', label: 'Distrito Federal' },
  { value: 'ES', label: 'Espírito Santo' },
  { value: 'GO', label: 'Goiás' },
  { value: 'MA', label: 'Maranhão' },
  { value: 'MT', label: 'Mato Grosso' },
  { value: 'MS', label: 'Mato Grosso do Sul' },
  { value: 'MG', label: 'Minas Gerais' },
  { value: 'PA', label: 'Pará' },
  { value: 'PB', label: 'Paraíba' },
  { value: 'PR', label: 'Paraná' },
  { value: 'PE', label: 'Pernambuco' },
  { value: 'PI', label: 'Piauí' },
  { value: 'RJ', label: 'Rio de Janeiro' },
  { value: 'RN', label: 'Rio Grande do Norte' },
  { value: 'RS', label: 'Rio Grande do Sul' },
  { value: 'RO', label: 'Rondônia' },
  { value: 'RR', label: 'Roraima' },
  { value: 'SC', label: 'Santa Catarina' },
  { value: 'SP', label: 'São Paulo' },
  { value: 'SE', label: 'Sergipe' },
  { value: 'TO', label: 'Tocantins' },
] as const

/**
 * Opções Sim/Não padrão
 */
export const OPCOES_SIM_NAO = [
  { value: '', label: 'Selecione', disabled: true },
  { value: 'sim', label: 'Sim' },
  { value: 'nao', label: 'Não' },
] as const

/**
 * Limites de caracteres
 */
export const LIMITES = {
  nome: { min: 2, max: 50 },
  email: { max: 100 },
  telefone: { min: 14, max: 15 }, // Com máscara
  cpf: { length: 14 }, // Com máscara
  cep: { length: 9 }, // Com máscara
  endereco: { max: 200 },
  complemento: { max: 100 },
  cidade: { max: 100 },
} as const
