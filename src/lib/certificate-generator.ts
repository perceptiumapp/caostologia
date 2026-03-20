/**
 * Gerador de Certificado de Conclusao do Principio 1
 * Caostologia - Design Elegante e Mistico
 */

import jsPDF from 'jspdf'

// Cores do tema
const COLORS = {
  gold: { r: 184, g: 150, b: 11 },
  goldDark: { r: 139, g: 114, b: 9 },
  goldLight: { r: 212, g: 175, b: 55 },
  cream: { r: 250, g: 245, b: 235 },
  textDark: { r: 45, g: 35, b: 25 },
  textBody: { r: 75, g: 65, b: 55 },
}

interface CertificateData {
  nome: string
  ultimoNome: string
  email: string
  cpf: string
  dataAprovacao: string
  cidadeIniciacao?: string
  candidaturaId: string
}

/**
 * Calcula cor com opacidade
 */
function getColorWithOpacity(opacity: number) {
  const r = Math.round(COLORS.goldLight.r + (255 - COLORS.goldLight.r) * (1 - opacity))
  const g = Math.round(COLORS.goldLight.g + (255 - COLORS.goldLight.g) * (1 - opacity))
  const b = Math.round(COLORS.goldLight.b + (255 - COLORS.goldLight.b) * (1 - opacity))
  return { r, g, b }
}

/**
 * Desenha um lotus egipcio estilizado
 */
function drawLotus(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.35)
  
  // Petala central
  doc.ellipse(x, y - size * 0.2, size * 0.08, size * 0.3, 'S')
  
  // Petalas laterais
  doc.ellipse(x - size * 0.18, y - size * 0.1, size * 0.06, size * 0.22, 'S')
  doc.ellipse(x + size * 0.18, y - size * 0.1, size * 0.06, size * 0.22, 'S')
  
  // Base
  doc.line(x - size * 0.12, y + size * 0.15, x + size * 0.12, y + size * 0.15)
  doc.line(x, y + size * 0.15, x, y + size * 0.3)
}

/**
 * Desenha um ankh estilizado
 */
function drawAnkh(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.4)
  
  // Loop superior
  doc.ellipse(x, y - size * 0.22, size * 0.12, size * 0.16, 'S')
  
  // Linha vertical
  doc.line(x, y - size * 0.06, x, y + size * 0.38)
  
  // Bracos horizontais
  doc.line(x - size * 0.22, y + size * 0.08, x + size * 0.22, y + size * 0.08)
}

/**
 * Desenha escaravelho sagrado (Khepri)
 */
function drawScarab(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Corpo oval
  doc.ellipse(x, y, size * 0.18, size * 0.25, 'S')
  
  // Cabeca
  doc.ellipse(x, y - size * 0.32, size * 0.1, size * 0.08, 'S')
  
  // Asas
  doc.ellipse(x - size * 0.28, y - size * 0.05, size * 0.12, size * 0.18, 'S')
  doc.ellipse(x + size * 0.28, y - size * 0.05, size * 0.12, size * 0.18, 'S')
  
  // Pernas
  doc.line(x - size * 0.12, y + size * 0.2, x - size * 0.2, y + size * 0.35)
  doc.line(x + size * 0.12, y + size * 0.2, x + size * 0.2, y + size * 0.35)
}

/**
 * Desenha disco solar com asas (Sol Alado)
 */
function drawWingedSun(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Disco central
  doc.circle(x, y, size * 0.12, 'S')
  
  // Asas esquerda
  doc.line(x - size * 0.12, y, x - size * 0.5, y - size * 0.08)
  doc.line(x - size * 0.12, y, x - size * 0.45, y)
  doc.line(x - size * 0.12, y, x - size * 0.5, y + size * 0.08)
  
  // Asas direita
  doc.line(x + size * 0.12, y, x + size * 0.5, y - size * 0.08)
  doc.line(x + size * 0.12, y, x + size * 0.45, y)
  doc.line(x + size * 0.12, y, x + size * 0.5, y + size * 0.08)
}

/**
 * Desenha olho de Horus (Wadjet)
 */
function drawEyeOfHorus(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setFillColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Forma do olho
  doc.ellipse(x, y - size * 0.05, size * 0.22, size * 0.1, 'S')
  
  // Pupila
  doc.circle(x, y - size * 0.05, size * 0.05, 'F')
  
  // Sobrancelha
  doc.line(x - size * 0.25, y - size * 0.18, x + size * 0.2, y - size * 0.18)
  
  // Linha decorativa (lagrima)
  doc.line(x + size * 0.05, y + size * 0.05, x + size * 0.08, y + size * 0.25)
  doc.line(x + size * 0.08, y + size * 0.25, x - size * 0.05, y + size * 0.3)
}

/**
 * Desenha pena de Maat (verdade e justica)
 */
function drawFeatherOfMaat(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.25)
  
  // Haste central
  doc.line(x, y - size * 0.4, x, y + size * 0.4)
  
  // Barbas da pena (lado esquerdo)
  for (let i = -3; i <= 3; i++) {
    const yOffset = i * size * 0.1
    doc.line(x, y + yOffset, x - size * 0.15, y + yOffset - size * 0.05)
  }
  
  // Barbas da pena (lado direito)
  for (let i = -3; i <= 3; i++) {
    const yOffset = i * size * 0.1
    doc.line(x, y + yOffset, x + size * 0.15, y + yOffset - size * 0.05)
  }
  
  // Ponta arredondada
  doc.ellipse(x, y - size * 0.42, size * 0.04, size * 0.06, 'S')
}

/**
 * Desenha pilar Djed (estabilidade)
 */
function drawDjed(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Base
  doc.line(x - size * 0.15, y + size * 0.35, x + size * 0.15, y + size * 0.35)
  
  // Coluna principal
  doc.line(x - size * 0.08, y + size * 0.35, x - size * 0.08, y - size * 0.15)
  doc.line(x + size * 0.08, y + size * 0.35, x + size * 0.08, y - size * 0.15)
  
  // Travessas horizontais
  doc.line(x - size * 0.18, y - size * 0.15, x + size * 0.18, y - size * 0.15)
  doc.line(x - size * 0.16, y - size * 0.25, x + size * 0.16, y - size * 0.25)
  doc.line(x - size * 0.14, y - size * 0.35, x + size * 0.14, y - size * 0.35)
}

/**
 * Desenha cetro Was (poder)
 */
function drawWasScepter(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Haste
  doc.line(x, y - size * 0.3, x, y + size * 0.35)
  
  // Cabeca de animal (Set) simplificada
  doc.line(x, y - size * 0.3, x + size * 0.12, y - size * 0.38)
  doc.line(x + size * 0.12, y - size * 0.38, x + size * 0.08, y - size * 0.25)
  
  // Base bifurcada
  doc.line(x, y + size * 0.35, x - size * 0.08, y + size * 0.42)
  doc.line(x, y + size * 0.35, x + size * 0.08, y + size * 0.42)
}

/**
 * Desenha serpente Uraeus (protecao real)
 */
function drawUraeus(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.3)
  
  // Corpo curvado
  doc.ellipse(x, y + size * 0.1, size * 0.08, size * 0.25, 'S')
  
  // Cabeca expandida (capuz da cobra)
  doc.ellipse(x, y - size * 0.25, size * 0.15, size * 0.1, 'S')
  
  // Olho
  doc.setFillColor(color.r, color.g, color.b)
  doc.circle(x, y - size * 0.25, size * 0.03, 'F')
}

/**
 * Desenha estrela de cinco pontas (simbolo celestial)
 */
function drawStar(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.25)
  
  const outerR = size * 0.2
  const innerR = size * 0.08
  
  for (let i = 0; i < 5; i++) {
    const angle1 = (i * 72 - 90) * Math.PI / 180
    const angle2 = ((i + 0.5) * 72 - 90) * Math.PI / 180
    const angle3 = ((i + 1) * 72 - 90) * Math.PI / 180
    
    const x1 = x + Math.cos(angle1) * outerR
    const y1 = y + Math.sin(angle1) * outerR
    const x2 = x + Math.cos(angle2) * innerR
    const y2 = y + Math.sin(angle2) * innerR
    const x3 = x + Math.cos(angle3) * outerR
    const y3 = y + Math.sin(angle3) * outerR
    
    doc.line(x1, y1, x2, y2)
    doc.line(x2, y2, x3, y3)
  }
}

/**
 * Desenha papiro (simbolo de conhecimento)
 */
function drawPapyrus(doc: jsPDF, x: number, y: number, size: number, opacity: number = 1) {
  const color = getColorWithOpacity(opacity)
  doc.setDrawColor(color.r, color.g, color.b)
  doc.setLineWidth(0.25)
  
  // Haste
  doc.line(x, y + size * 0.4, x, y - size * 0.1)
  
  // Flores do papiro
  doc.line(x, y - size * 0.1, x - size * 0.15, y - size * 0.35)
  doc.line(x, y - size * 0.1, x - size * 0.05, y - size * 0.4)
  doc.line(x, y - size * 0.1, x + size * 0.05, y - size * 0.4)
  doc.line(x, y - size * 0.1, x + size * 0.15, y - size * 0.35)
}

/**
 * Desenha borda egipcia decorativa diversificada
 */
function drawEgyptianBorder(doc: jsPDF, pageWidth: number, pageHeight: number, margin: number) {
  const opacity = 0.55
  
  // Array de funcoes de simbolos para variar
  const topSymbols = [drawAnkh, drawScarab, drawFeatherOfMaat, drawDjed, drawLotus, drawWasScepter, drawPapyrus, drawStar]
  const sideSymbols = [drawEyeOfHorus, drawUraeus, drawFeatherOfMaat, drawLotus, drawStar, drawDjed]
  
  // === BORDA SUPERIOR ===
  const topY = margin + 6
  const topSpacing = (pageWidth - margin * 2 - 50) / 12
  for (let i = 0; i < 12; i++) {
    const x = margin + 30 + i * topSpacing
    const symbolFunc = topSymbols[i % topSymbols.length]
    symbolFunc(doc, x, topY, 7, opacity * (0.7 + (i % 3) * 0.15))
  }
  
  // === BORDA INFERIOR ===
  const bottomY = pageHeight - margin - 6
  for (let i = 0; i < 12; i++) {
    const x = margin + 30 + i * topSpacing
    const symbolFunc = topSymbols[(i + 4) % topSymbols.length]
    symbolFunc(doc, x, bottomY, 7, opacity * (0.7 + (i % 3) * 0.15))
  }
  
  // === DISCO SOLAR ALADO NO TOPO (centralizado) ===
  drawWingedSun(doc, pageWidth / 2, margin + 6, 14, opacity * 0.8)
  
  // === BORDA ESQUERDA ===
  const leftX = margin + 6
  const sideSpacing = (pageHeight - margin * 2 - 60) / 7
  for (let i = 0; i < 7; i++) {
    const y = margin + 35 + i * sideSpacing
    const symbolFunc = sideSymbols[i % sideSymbols.length]
    symbolFunc(doc, leftX, y, 6, opacity * (0.6 + (i % 2) * 0.2))
  }
  
  // === BORDA DIREITA ===
  const rightX = pageWidth - margin - 6
  for (let i = 0; i < 7; i++) {
    const y = margin + 35 + i * sideSpacing
    const symbolFunc = sideSymbols[(i + 3) % sideSymbols.length]
    symbolFunc(doc, rightX, y, 6, opacity * (0.6 + (i % 2) * 0.2))
  }
}

/**
 * Desenha ornamento de canto egipcio
 */
function drawCornerOrnament(doc: jsPDF, x: number, y: number, size: number, rotation: number) {
  doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.setLineWidth(0.5)
  
  // Ankh no canto
  const cx = x + size / 2
  const cy = y + size / 2
  
  // Circulo do ankh
  doc.ellipse(cx, cy - size * 0.15, size * 0.15, size * 0.2, 'S')
  
  // Linha vertical
  doc.line(cx, cy + size * 0.05, cx, cy + size * 0.4)
  
  // Bracos
  doc.line(cx - size * 0.25, cy + size * 0.15, cx + size * 0.25, cy + size * 0.15)
  
  // Linhas decorativas nos cantos
  doc.setLineWidth(0.3)
  if (rotation === 0) {
    doc.line(x, y + size * 0.8, x, y)
    doc.line(x, y, x + size * 0.8, y)
  } else if (rotation === 1) {
    doc.line(x + size * 0.2, y, x + size, y)
    doc.line(x + size, y, x + size, y + size * 0.8)
  } else if (rotation === 2) {
    doc.line(x, y + size * 0.2, x, y + size)
    doc.line(x, y + size, x + size * 0.8, y + size)
  } else {
    doc.line(x + size * 0.2, y + size, x + size, y + size)
    doc.line(x + size, y + size * 0.2, x + size, y + size)
  }
}

/**
 * Desenha decoracao central (simbolo estilizado)
 */
function drawCentralSymbol(doc: jsPDF, x: number, y: number, size: number) {
  doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.setLineWidth(1.2)
  
  // Ankh central mais elaborado
  // Circulo superior (loop)
  doc.ellipse(x, y - size * 0.25, size * 0.18, size * 0.22, 'S')
  
  // Linha vertical
  doc.setLineWidth(1)
  doc.line(x, y, x, y + size * 0.5)
  
  // Bracos horizontais
  doc.line(x - size * 0.3, y + size * 0.15, x + size * 0.3, y + size * 0.15)
  
  // Detalhes decorativos
  doc.setLineWidth(0.5)
  doc.circle(x, y + size * 0.5, size * 0.05, 'S')
}

/**
 * Gera o PDF do certificado de conclusao
 */
export async function gerarCertificadoPDF(
  data: CertificateData,
  logoBase64?: string
): Promise<Blob> {
  // Formato paisagem para certificado
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()

  // === FUNDO COM DEGRADE SUTIL ===
  // Criar degrade do creme para um tom levemente mais escuro
  const steps = 50
  for (let i = 0; i < steps; i++) {
    const ratio = i / steps
    // De creme claro (topo) para creme mais dourado (base)
    const r = Math.round(252 - ratio * 12)
    const g = Math.round(248 - ratio * 15)
    const b = Math.round(240 - ratio * 20)
    
    doc.setFillColor(r, g, b)
    const yStart = (pageHeight / steps) * i
    const yHeight = pageHeight / steps + 1
    doc.rect(0, yStart, pageWidth, yHeight, 'F')
  }

  // Bordas douradas ornamentadas
  const borderMargin = 10
  const borderWidth = 1.5

  // Borda externa dourada
  doc.setDrawColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.setLineWidth(borderWidth)
  doc.rect(borderMargin, borderMargin, pageWidth - borderMargin * 2, pageHeight - borderMargin * 2)

  // Borda interna fina
  doc.setLineWidth(0.4)
  doc.setDrawColor(COLORS.goldLight.r, COLORS.goldLight.g, COLORS.goldLight.b)
  doc.rect(borderMargin + 12, borderMargin + 12, pageWidth - (borderMargin + 12) * 2, pageHeight - (borderMargin + 12) * 2)

  // Desenhar borda egipcia decorativa
  drawEgyptianBorder(doc, pageWidth, pageHeight, borderMargin)

  // Ornamentos nos cantos
  const cornerSize = 18
  drawCornerOrnament(doc, borderMargin + 1, borderMargin + 1, cornerSize, 0)
  drawCornerOrnament(doc, pageWidth - borderMargin - 1 - cornerSize, borderMargin + 1, cornerSize, 1)
  drawCornerOrnament(doc, borderMargin + 1, pageHeight - borderMargin - 1 - cornerSize, cornerSize, 2)
  drawCornerOrnament(doc, pageWidth - borderMargin - 1 - cornerSize, pageHeight - borderMargin - 1 - cornerSize, cornerSize, 3)

  // === CABECALHO ===
  let yPos = 30

  // Simbolo central estilizado
  drawCentralSymbol(doc, pageWidth / 2, yPos, 10)
  yPos += 16

  // Logo ou Titulo
  if (logoBase64) {
    try {
      // Logo centralizado e simetrico
      const logoWidth = 60
      const logoHeight = 16
      doc.addImage(logoBase64, 'PNG', (pageWidth - logoWidth) / 2, yPos - 3, logoWidth, logoHeight)
      yPos += 18
    } catch {
      doc.setFontSize(26)
      doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
      doc.setFont('helvetica', 'bold')
      doc.text('CAOSTOLOGIA', pageWidth / 2, yPos + 5, { align: 'center' })
      yPos += 14
    }
  } else {
    doc.setFontSize(26)
    doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
    doc.setFont('helvetica', 'bold')
    doc.text('CAOSTOLOGIA', pageWidth / 2, yPos + 5, { align: 'center' })
    yPos += 14
  }

  // Subtitulo
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.text('ORDEM INICIATICA', pageWidth / 2, yPos, { align: 'center' })
  yPos += 12

  // === TITULO DO CERTIFICADO ===
  doc.setFontSize(22)
  doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
  doc.setFont('helvetica', 'bold')
  doc.text('CERTIFICADO DE CONCLUSAO', pageWidth / 2, yPos, { align: 'center' })
  yPos += 6

  // Linha decorativa
  doc.setDrawColor(COLORS.goldLight.r, COLORS.goldLight.g, COLORS.goldLight.b)
  doc.setLineWidth(0.6)
  doc.line(pageWidth / 2 - 55, yPos, pageWidth / 2 + 55, yPos)
  yPos += 7

  doc.setFontSize(13)
  doc.setTextColor(COLORS.gold.r, COLORS.gold.g, COLORS.gold.b)
  doc.setFont('helvetica', 'italic')
  doc.text('Principio 1', pageWidth / 2, yPos, { align: 'center' })
  yPos += 14

  // === CORPO DO CERTIFICADO ===
  doc.setFontSize(11)
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.setFont('helvetica', 'normal')
  doc.text('Certificamos que', pageWidth / 2, yPos, { align: 'center' })
  yPos += 10

  // Nome do candidato em destaque
  doc.setFontSize(20)
  doc.setTextColor(COLORS.textDark.r, COLORS.textDark.g, COLORS.textDark.b)
  doc.setFont('helvetica', 'bold')
  const nomeCompleto = `${data.nome} ${data.ultimoNome}`
  doc.text(nomeCompleto, pageWidth / 2, yPos, { align: 'center' })
  yPos += 4

  // Linha sob o nome
  const nomeWidth = doc.getTextWidth(nomeCompleto)
  doc.setDrawColor(COLORS.goldLight.r, COLORS.goldLight.g, COLORS.goldLight.b)
  doc.setLineWidth(0.4)
  doc.line(pageWidth / 2 - nomeWidth / 2 - 8, yPos, pageWidth / 2 + nomeWidth / 2 + 8, yPos)
  yPos += 10

  // Texto de conclusao
  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)

  const textoConlusao = [
    'concluiu com exito os estudos e praticas correspondentes ao',
    'Principio 1 da Caostologia, demonstrando dedicacao,',
    'compreensao e compromisso com os ensinamentos da Tradicao.',
  ]

  textoConlusao.forEach(linha => {
    doc.text(linha, pageWidth / 2, yPos, { align: 'center' })
    yPos += 5
  })

  yPos += 6

  // Cidade de iniciacao
  if (data.cidadeIniciacao) {
    const cidadeFormatada = data.cidadeIniciacao === 'brasilia' ? 'Brasilia' 
      : data.cidadeIniciacao === 'sao_paulo' ? 'Sao Paulo' 
      : data.cidadeIniciacao === 'goiania' ? 'Goiania' 
      : data.cidadeIniciacao
    doc.setFontSize(9)
    doc.setFont('helvetica', 'italic')
    doc.text(`Local de Iniciacao: ${cidadeFormatada}`, pageWidth / 2, yPos, { align: 'center' })
    yPos += 8
  }

  // === RODAPE ===
  // Data de emissao
  const dataEmissao = new Date().toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  })

  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.text(`Emitido em ${dataEmissao}`, pageWidth / 2, pageHeight - 42, { align: 'center' })

  // Assinatura
  doc.setDrawColor(COLORS.goldLight.r, COLORS.goldLight.g, COLORS.goldLight.b)
  doc.setLineWidth(0.4)
  doc.line(pageWidth / 2 - 35, pageHeight - 32, pageWidth / 2 + 35, pageHeight - 32)

  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(COLORS.goldDark.r, COLORS.goldDark.g, COLORS.goldDark.b)
  doc.text('Dr. Diego de Araujo', pageWidth / 2, pageHeight - 27, { align: 'center' })

  doc.setFont('helvetica', 'italic')
  doc.setFontSize(7)
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.text('Caostologia', pageWidth / 2, pageHeight - 23, { align: 'center' })

  // Codigo de verificacao
  doc.setFontSize(6)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(COLORS.textBody.r, COLORS.textBody.g, COLORS.textBody.b)
  doc.text(`Codigo de verificacao: ${data.candidaturaId}`, pageWidth / 2, pageHeight - 15, { align: 'center' })

  return doc.output('blob')
}

/**
 * Baixar certificado como PDF
 */
export async function downloadCertificado(
  data: CertificateData,
  logoBase64?: string
): Promise<void> {
  const blob = await gerarCertificadoPDF(data, logoBase64)
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `Certificado_Principio1_${data.nome}_${data.ultimoNome}.pdf`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
