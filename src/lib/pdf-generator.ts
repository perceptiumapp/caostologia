/**
 * Gerador de PDF para Entrevistas de Filiação
 * Caostologia - Tema Claro Elegante
 */

import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import {
  CandidaturaCompleta,
  calcularScore,
  getTextoClassificacao,
  formatarData,
  mascararCPF,
  PERGUNTAS_FILIACAO,
} from './filiacao-scoring'

// Cores do tema claro
const COLORS = {
  // Fundos
  bgLight: { r: 245, g: 240, b: 232 }, // #F5F0E8
  bgWhite: { r: 255, g: 255, b: 255 },
  bgCard: { r: 250, g: 248, b: 244 },
  
  // Dourados
  gold: { r: 184, g: 150, b: 11 }, // #B8960B
  goldDark: { r: 139, g: 114, b: 9 }, // #8B7209
  goldLight: { r: 212, g: 175, b: 55 }, // #D4AF37
  
  // Textos
  textDark: { r: 31, g: 41, b: 55 }, // #1F2937
  textBody: { r: 75, g: 85, b: 99 }, // #4B5563
  textLight: { r: 107, g: 114, b: 128 }, // #6B7280
  
  // Status
  success: { r: 21, g: 128, b: 61 }, // #15803D
  info: { r: 29, g: 78, b: 216 }, // #1D4ED8
  warning: { r: 161, g: 98, b: 7 }, // #A16207
  error: { r: 185, g: 28, b: 28 }, // #B91C1C
}

/**
 * Carrega imagem de URL e converte para base64
 */
async function carregarImagemUrl(url: string): Promise<string | null> {
  try {
    const response = await fetch(url)
    const blob = await response.blob()
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result as string)
      reader.onerror = () => resolve(null)
      reader.readAsDataURL(blob)
    })
  } catch (error) {
    console.error('Erro ao carregar imagem:', error)
    return null
  }
}

/**
 * Gera o PDF de avaliação de entrevista
 */
export async function gerarPDFCandidatura(
  candidatura: CandidaturaCompleta,
  logoBase64?: string
): Promise<Blob> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 15
  let yPos = margin

  // Calcular score
  const resultado = calcularScore(candidatura.respostas)
  
  // Carregar foto de perfil se disponível
  let fotoPerfilBase64: string | null = null
  if (candidatura.dadosPessoais.fotoPerfilUrl) {
    fotoPerfilBase64 = await carregarImagemUrl(candidatura.dadosPessoais.fotoPerfilUrl)
  }

  // === HEADER ELEGANTE ===
  const headerHeight = 45
  
  // Background do header - gradiente dourado sutil
  doc.setFillColor(COLORS.bgLight.r, COLORS.bgLight.g, COLORS.bgLight.b)
  doc.rect(0, 0, pageWidth, headerHeight, 'F')
  
  // Faixa dourada superior
  doc.setFillColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.rect(0, 0, pageWidth, 3, 'F')
  
  // Linha decorativa inferior
  doc.setDrawColor(COLORS.goldLight.r, COLORS.goldLight.g, COLORS.goldLight.b)
  doc.setLineWidth(0.5)
  doc.line(margin, headerHeight - 2, pageWidth - margin, headerHeight - 2)

  // Logo ou Título
  if (logoBase64) {
    try {
      doc.addImage(logoBase64, 'PNG', pageWidth / 2 - 30, 8, 60, 18)
    } catch {
      doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
      doc.setFontSize(24)
      doc.setFont('helvetica', 'bold')
      doc.text('CAOSTOLOGIA', pageWidth / 2, 18, { align: 'center' })
    }
  } else {
    doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
    doc.setFontSize(24)
    doc.setFont('helvetica', 'bold')
    doc.text('CAOSTOLOGIA', pageWidth / 2, 18, { align: 'center' })
  }

  // Subtítulo
  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.text('Relatório de Avaliação de Entrevista', pageWidth / 2, 28, { align: 'center' })

  // Data e protocolo
  doc.setFontSize(8)
  doc.setTextColor(COLORS.textLight.r, COLORS.textLight.g, COLORS.textLight.b)
  const dataRelatorio = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
  doc.text(`Gerado em: ${dataRelatorio}`, pageWidth / 2, 35, { align: 'center' })

  if (candidatura.candidaturaId) {
    doc.text(`Protocolo: ${candidatura.candidaturaId}`, pageWidth / 2, 40, { align: 'center' })
  }

  yPos = headerHeight + 10

  // === SCORE GERAL ===
  const scoreBoxHeight = 35
  
  // Fundo do box de score - branco com borda
  doc.setFillColor(COLORS.bgWhite.r, COLORS.bgWhite.g, COLORS.bgWhite.b)
  doc.roundedRect(margin, yPos, pageWidth - margin * 2, scoreBoxHeight, 4, 4, 'F')
  
  // Borda dourada
  doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.setLineWidth(0.8)
  doc.roundedRect(margin, yPos, pageWidth - margin * 2, scoreBoxHeight, 4, 4, 'S')

  // Título do score
  doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
  doc.setFontSize(10)
  doc.setFont('helvetica', 'bold')
  doc.text('SCORE DE AVALIAÇÃO', margin + 8, yPos + 8)

  // Score numérico grande
  doc.setFontSize(36)
  const corScore = getScoreColor(resultado.classificacao)
  doc.setTextColor(corScore.r, corScore.g, corScore.b)
  doc.text(`${resultado.percentual}%`, margin + 8, yPos + 26)

  // Barra de progresso visual
  const barraX = margin + 55
  const barraY = yPos + 14
  const barraWidth = 85
  const barraHeight = 12

  // Background da barra
  doc.setFillColor(230, 225, 218)
  doc.roundedRect(barraX, barraY, barraWidth, barraHeight, 4, 4, 'F')

  // Preenchimento da barra
  doc.setFillColor(corScore.r, corScore.g, corScore.b)
  const fillWidth = Math.max(8, (barraWidth * resultado.percentual) / 100)
  doc.roundedRect(barraX, barraY, fillWidth, barraHeight, 4, 4, 'F')

  // Classificação
  doc.setFontSize(12)
  doc.setTextColor(corScore.r, corScore.g, corScore.b)
  doc.setFont('helvetica', 'bold')
  doc.text(getTextoClassificacao(resultado.classificacao), barraX, yPos + 32)

  yPos += scoreBoxHeight + 12

  // === DADOS DO CANDIDATO ===
  // Linha decorativa dourada
  doc.setFillColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.rect(margin, yPos - 3, 4, 10, 'F')
  
  doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('DADOS DO CANDIDATO', margin + 8, yPos + 4)
  yPos += 12

  // Formatar cidade de iniciação
  const formatarCidadeIniciacao = (cidade: string) => {
    const cidades: Record<string, string> = {
      'brasilia': 'Brasília - DF',
      'sao_paulo': 'São Paulo - SP',
      'goiania': 'Goiânia - GO'
    }
    return cidades[cidade] || cidade
  }

  // Formatar como conheceu
  const formatarComoConheceu = (como: string, indicadoPor?: string) => {
    const opcoes: Record<string, string> = {
      'facebook': 'Facebook',
      'instagram': 'Instagram',
      'youtube': 'YouTube',
      'google': 'Google (pesquisa)',
      'indicacao': `Indicação${indicadoPor ? ` de ${indicadoPor}` : ''}`,
      'outro': 'Outro'
    }
    return opcoes[como] || como
  }

  // === FOTO DE PERFIL (se disponível) ===
  const fotoSize = 30
  const fotoX = pageWidth - margin - fotoSize
  const fotoY = yPos
  
  if (fotoPerfilBase64) {
    try {
      // Fundo branco para a foto
      doc.setFillColor(255, 255, 255)
      doc.roundedRect(fotoX, fotoY, fotoSize, fotoSize, 2, 2, 'F')
      
      // Borda dourada
      doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
      doc.setLineWidth(0.8)
      doc.roundedRect(fotoX, fotoY, fotoSize, fotoSize, 2, 2, 'S')
      
      // Adicionar foto
      doc.addImage(fotoPerfilBase64, 'JPEG', fotoX + 1, fotoY + 1, fotoSize - 2, fotoSize - 2)
      
      // Label "Foto 3x4"
      doc.setFontSize(7)
      doc.setTextColor(COLORS.textLight.r, COLORS.textLight.g, COLORS.textLight.b)
      doc.setFont('helvetica', 'normal')
      doc.text('Foto 3x4', fotoX + fotoSize / 2, fotoY + fotoSize + 4, { align: 'center' })
    } catch (error) {
      console.error('Erro ao adicionar foto no PDF:', error)
    }
  }

  const dadosCandidato = [
    ['Nome Completo', `${candidatura.dadosPessoais.nome} ${candidatura.dadosPessoais.ultimoNome}`],
    ['Email', candidatura.dadosPessoais.email],
    ['Telefone', candidatura.dadosPessoais.telefone],
    ['CPF', mascararCPF(candidatura.dadosPessoais.cpf)],
    ['Data de Nascimento', formatarData(candidatura.dadosPessoais.dataNascimento)],
    ['Local do Princípio 1', formatarCidadeIniciacao(candidatura.dadosPessoais.cidadeIniciacao)],
    ['Cidade/Estado', `${candidatura.dadosPessoais.cidade} - ${candidatura.dadosPessoais.estado}`],
    ['Endereço', candidatura.dadosPessoais.endereco + (candidatura.dadosPessoais.complemento ? `, ${candidatura.dadosPessoais.complemento}` : '')],
    ['CEP', candidatura.dadosPessoais.cep],
    ['Como conheceu', formatarComoConheceu(candidatura.respostas?.comoConheceu || '', candidatura.respostas?.indicadoPor)],
  ]

  // Ajustar largura da tabela para não sobrepor a foto
  const tableWidth = fotoPerfilBase64 ? pageWidth - margin * 2 - fotoSize - 5 : pageWidth - margin * 2

  autoTable(doc, {
    startY: yPos,
    head: [],
    body: dadosCandidato,
    theme: 'plain',
    styles: {
      fontSize: 9,
      cellPadding: 3,
      textColor: [COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b],
    },
    columnStyles: {
      0: { fontStyle: 'bold', cellWidth: 42, textColor: [COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b] },
      1: { cellWidth: 'auto', textColor: [COLORS.textDark.r, COLORS.textDark.g, COLORS.textDark.b] },
    },
    alternateRowStyles: {
      fillColor: [COLORS.bgCard.r, COLORS.bgCard.g, COLORS.bgCard.b],
    },
    margin: { left: margin, right: pageWidth - margin - tableWidth },
  })

  yPos = (doc as any).lastAutoTable.finalY + 10

  // === ALERTAS (se houver) ===
  if (resultado.alertas.length > 0) {
    doc.setFillColor(254, 242, 242)
    doc.setDrawColor(COLORS.error.r, COLORS.error.g, COLORS.error.b)
    doc.setLineWidth(0.5)
    doc.roundedRect(margin, yPos, pageWidth - margin * 2, 12 + resultado.alertas.length * 6, 3, 3, 'FD')

    doc.setTextColor(COLORS.error.r, COLORS.error.g, COLORS.error.b)
    doc.setFontSize(10)
    doc.setFont('helvetica', 'bold')
    doc.text('ALERTAS DE AVALIAÇÃO', margin + 5, yPos + 7)
    yPos += 12

    doc.setFontSize(9)
    doc.setFont('helvetica', 'normal')
    for (const alerta of resultado.alertas) {
      doc.text(`• ${alerta}`, margin + 8, yPos)
      yPos += 5
    }
    yPos += 8
  }

  // === RESPOSTAS DETALHADAS ===
  // Linha decorativa
  doc.setFillColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.rect(margin, yPos - 2, 4, 10, 'F')
  
  doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
  doc.setFontSize(12)
  doc.setFont('helvetica', 'bold')
  doc.text('RESPOSTAS DA ENTREVISTA', margin + 8, yPos + 5)
  yPos += 14

  // Agrupar por categoria
  const categorias = {
    compromisso: { titulo: 'Compromisso com a Ordem', items: [] as typeof resultado.detalhes },
    valores: { titulo: 'Valores e Crenças', items: [] as typeof resultado.detalhes },
    perfil: { titulo: 'Perfil Comportamental', items: [] as typeof resultado.detalhes },
    dados_pessoais: { titulo: 'Informações Adicionais', items: [] as typeof resultado.detalhes },
  }

  for (const detalhe of resultado.detalhes) {
    const perguntaConfig = PERGUNTAS_FILIACAO.find(p => p.id === detalhe.perguntaId)
    if (perguntaConfig) {
      categorias[perguntaConfig.categoria as keyof typeof categorias].items.push(detalhe)
    }
  }

  // Renderizar cada categoria
  for (const [, categoria] of Object.entries(categorias)) {
    if (categoria.items.length === 0) continue

    // Verificar se precisa nova página
    if (yPos > pageHeight - 60) {
      doc.addPage()
      yPos = margin
    }

    // Título da categoria com fundo dourado
    doc.setFillColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
    doc.roundedRect(margin, yPos, pageWidth - margin * 2, 9, 2, 2, 'F')
    doc.setTextColor(255, 255, 255)
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text(categoria.titulo.toUpperCase(), margin + 5, yPos + 6)
    yPos += 13

    // Tabela de respostas
    const tabelaDados = categoria.items.map(item => {
      const percentualItem = Math.round((item.score / item.maxScore) * 100)
      return [
        item.pergunta,
        item.respostaLabel,
        `${item.score.toFixed(1)}/${item.maxScore}`,
        `${percentualItem}%`,
      ]
    })

    autoTable(doc, {
      startY: yPos,
      head: [['Pergunta', 'Resposta', 'Score', '%']],
      body: tabelaDados,
      theme: 'striped',
      headStyles: {
        fillColor: [COLORS.bgLight.r, COLORS.bgLight.g, COLORS.bgLight.b],
        textColor: [COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b],
        fontSize: 8,
        fontStyle: 'bold',
        lineWidth: 0.1,
        lineColor: [200, 195, 185],
      },
      bodyStyles: {
        fontSize: 8,
        textColor: [COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b],
        cellPadding: 3,
        lineWidth: 0.1,
        lineColor: [220, 215, 205],
      },
      columnStyles: {
        0: { cellWidth: 55, textColor: [COLORS.textDark.r, COLORS.textDark.g, COLORS.textDark.b] },
        1: { cellWidth: 80, textColor: [COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b] },
        2: { cellWidth: 20, halign: 'center', fontStyle: 'bold' },
        3: { cellWidth: 18, halign: 'center', fontStyle: 'bold' },
      },
      alternateRowStyles: {
        fillColor: [COLORS.bgCard.r, COLORS.bgCard.g, COLORS.bgCard.b],
      },
      margin: { left: margin, right: margin },
      didParseCell: function(data) {
        // Colorir a coluna de porcentagem
        if (data.column.index === 3 && data.section === 'body') {
          const valor = parseInt(data.cell.raw as string)
          if (valor >= 80) {
            data.cell.styles.textColor = [COLORS.success.r, COLORS.success.g, COLORS.success.b]
          } else if (valor >= 60) {
            data.cell.styles.textColor = [COLORS.info.r, COLORS.info.g, COLORS.info.b]
          } else if (valor >= 40) {
            data.cell.styles.textColor = [COLORS.warning.r, COLORS.warning.g, COLORS.warning.b]
          } else {
            data.cell.styles.textColor = [COLORS.error.r, COLORS.error.g, COLORS.error.b]
          }
        }
        // Score colorido
        if (data.column.index === 2 && data.section === 'body') {
          data.cell.styles.textColor = [COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b]
        }
      },
    })

    yPos = (doc as any).lastAutoTable.finalY + 8
  }

  // === RODAPÉ ELEGANTE ===
  const addFooter = (pageNum: number, totalPages: number) => {
    // Faixa de fundo clara
    doc.setFillColor(COLORS.bgLight.r, COLORS.bgLight.g, COLORS.bgLight.b)
    doc.rect(0, pageHeight - 16, pageWidth, 16, 'F')
    
    // Linha dourada superior
    doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
    doc.setLineWidth(0.5)
    doc.line(margin, pageHeight - 16, pageWidth - margin, pageHeight - 16)

    // Texto do footer
    doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
    doc.setFontSize(8)
    doc.setFont('helvetica', 'normal')
    doc.text('Documento Confidencial - Caostologia', pageWidth / 2, pageHeight - 9, { align: 'center' })
    
    doc.setTextColor(COLORS.textLight.r, COLORS.textLight.g, COLORS.textLight.b)
    doc.setFontSize(7)
    doc.text(`Página ${pageNum} de ${totalPages}`, pageWidth / 2, pageHeight - 4, { align: 'center' })
  }

  // Adicionar rodapé em todas as páginas
  const docInternal = doc as unknown as { internal: { getNumberOfPages: () => number } }
  const totalPages = docInternal.internal.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    addFooter(i, totalPages)
  }

  return doc.output('blob')
}

/**
 * Retorna cor RGB baseada na classificação
 */
function getScoreColor(classificacao: string): { r: number; g: number; b: number } {
  switch (classificacao) {
    case 'excelente':
      return COLORS.success
    case 'bom':
      return COLORS.info
    case 'regular':
      return COLORS.warning
    case 'atencao':
      return { r: 194, g: 65, b: 12 }
    case 'reprovado':
      return COLORS.error
    default:
      return COLORS.textBody
  }
}

/**
 * Gera o PDF e faz download automaticamente
 */
export async function downloadPDFCandidatura(
  candidatura: CandidaturaCompleta,
  logoBase64?: string
): Promise<void> {
  const blob = await gerarPDFCandidatura(candidatura, logoBase64)
  const url = URL.createObjectURL(blob)
  
  const nomeArquivo = `entrevista_${candidatura.dadosPessoais.nome.toLowerCase()}_${candidatura.dadosPessoais.ultimoNome.toLowerCase()}_${new Date().toISOString().split('T')[0]}.pdf`
  
  const link = document.createElement('a')
  link.href = url
  link.download = nomeArquivo
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

/**
 * Carrega a logo como base64
 */
export async function carregarLogoBase64(): Promise<string | undefined> {
  try {
    // Usar logo normal para o tema claro
    const response = await fetch('/images/shared/logo.png')
    const blob = await response.blob()
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.onloadend = () => resolve(reader.result as string)
      reader.onerror = () => resolve(undefined)
      reader.readAsDataURL(blob)
    })
  } catch {
    return undefined
  }
}
