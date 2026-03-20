/**
 * MÁSCARAS DE INPUT - CAOSTOLOGIA
 * =============================
 * 
 * Funções para formatação de campos de entrada.
 */

/**
 * Remove todos os caracteres não numéricos
 */
export function onlyNumbers(value: string): string {
  return value.replace(/\D/g, '')
}

/**
 * Máscara de CPF: 000.000.000-00
 */
export function maskCPF(value: string): string {
  const numbers = onlyNumbers(value)
  return numbers
    .slice(0, 11)
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

/**
 * Valida CPF (dígitos verificadores)
 */
export function isValidCPF(cpf: string): boolean {
  const numbers = onlyNumbers(cpf)
  
  if (numbers.length !== 11) return false
  
  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1+$/.test(numbers)) return false
  
  // Validação do primeiro dígito verificador
  let sum = 0
  for (let i = 0; i < 9; i++) {
    sum += parseInt(numbers[i]) * (10 - i)
  }
  let remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(numbers[9])) return false
  
  // Validação do segundo dígito verificador
  sum = 0
  for (let i = 0; i < 10; i++) {
    sum += parseInt(numbers[i]) * (11 - i)
  }
  remainder = (sum * 10) % 11
  if (remainder === 10 || remainder === 11) remainder = 0
  if (remainder !== parseInt(numbers[10])) return false
  
  return true
}

/**
 * Máscara de telefone: (00) 00000-0000 ou (00) 0000-0000
 */
export function maskPhone(value: string): string {
  const numbers = onlyNumbers(value)
  const length = numbers.length
  
  if (length <= 2) {
    return numbers.replace(/(\d{1,2})/, '($1')
  }
  if (length <= 6) {
    return numbers.replace(/(\d{2})(\d{1,4})/, '($1) $2')
  }
  if (length <= 10) {
    return numbers.replace(/(\d{2})(\d{4})(\d{1,4})/, '($1) $2-$3')
  }
  return numbers
    .slice(0, 11)
    .replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
}

/**
 * Valida telefone brasileiro
 */
export function isValidPhone(phone: string): boolean {
  const numbers = onlyNumbers(phone)
  return numbers.length >= 10 && numbers.length <= 11
}

/**
 * Máscara de CEP: 00000-000
 */
export function maskCEP(value: string): string {
  const numbers = onlyNumbers(value)
  return numbers
    .slice(0, 8)
    .replace(/(\d{5})(\d{1,3})/, '$1-$2')
}

/**
 * Valida CEP
 */
export function isValidCEP(cep: string): boolean {
  const numbers = onlyNumbers(cep)
  return numbers.length === 8
}

/**
 * Máscara de data: DD/MM/AAAA
 */
export function maskDate(value: string): string {
  const numbers = onlyNumbers(value)
  return numbers
    .slice(0, 8)
    .replace(/(\d{2})(\d)/, '$1/$2')
    .replace(/(\d{2})(\d)/, '$1/$2')
}

/**
 * Valida email
 */
export function isValidEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Formata nome próprio (primeira letra maiúscula)
 */
export function formatName(value: string): string {
  return value
    .toLowerCase()
    .split(' ')
    .map(word => {
      if (word.length <= 2 && !['da', 'de', 'do', 'das', 'dos', 'e'].includes(word)) {
        return word.toUpperCase()
      }
      if (['da', 'de', 'do', 'das', 'dos', 'e'].includes(word)) {
        return word
      }
      return word.charAt(0).toUpperCase() + word.slice(1)
    })
    .join(' ')
}

/**
 * Aplica máscara baseada no tipo
 */
export function applyMask(value: string, type: 'cpf' | 'phone' | 'cep' | 'date' | 'name'): string {
  switch (type) {
    case 'cpf':
      return maskCPF(value)
    case 'phone':
      return maskPhone(value)
    case 'cep':
      return maskCEP(value)
    case 'date':
      return maskDate(value)
    case 'name':
      return formatName(value)
    default:
      return value
  }
}
