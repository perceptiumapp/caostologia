/**
 * SERVIÇO DE EMAIL - CAOSTOLOGIA
 * ============================
 * 
 * Envia emails formatados para análise por IA.
 * 
 * CONFIGURAÇÃO:
 * Adicione as variáveis de ambiente no arquivo .env.local:
 * - SMTP_HOST=smtp.gmail.com
 * - SMTP_PORT=587
 * - SMTP_USER=seu-email@gmail.com
 * - SMTP_PASS=sua-senha-de-app
 * - EMAIL_TO=destinatario@caostologia.com.br
 * - EMAIL_FROM=contato@caostologia.com.br
 */

import { ScoringResult, gerarResumoParaIA } from './scoring'

// Helper para formatar como conheceu no email
function formatarComoConheceuEmail(como?: string, indicadoPor?: string): string {
  if (!como) return 'Não informado'
  const opcoes: Record<string, string> = {
    'facebook': 'Facebook',
    'instagram': 'Instagram',
    'youtube': 'YouTube',
    'google': 'Google (pesquisa)',
    'indicacao': `Indicação de membro${indicadoPor ? `: ${indicadoPor}` : ''}`,
    'outro': 'Outro'
  }
  return opcoes[como] || como
}

interface DadosPessoais {
  nome: string
  ultimoNome: string
  email: string
  telefone: string
  cpf: string
  dataNascimento: string
  cidadeIniciacao: string
  endereco: string
  complemento?: string
  cidade: string
  estado: string
  cep: string
}

interface Perguntas {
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
  aceitaLGPD: boolean
}

export interface CandidaturaData {
  candidaturaId: string
  dataEnvio: string
  dadosPessoais: DadosPessoais
  perguntas: Perguntas
  scoring: ScoringResult
}

/**
 * Gera o conteúdo do email em formato estruturado para IA
 */
export function gerarEmailParaIA(data: CandidaturaData): {
  assunto: string
  textoPlano: string
  html: string
  jsonEstruturado: string
} {
  const { dadosPessoais, perguntas, scoring, candidaturaId, dataEnvio } = data
  
  // =========================================================
  // ASSUNTO DO EMAIL
  // =========================================================
  const statusEmoji = {
    'APROVADO': '✅',
    'ANALISE_MANUAL': '🔍',
    'REPROVADO': '❌',
  }
  
  const assunto = `${statusEmoji[scoring.status]} [ENTREVISTA] ${dadosPessoais.nome} ${dadosPessoais.ultimoNome} - ${scoring.status} (${scoring.percentual}%)`
  
  // =========================================================
  // JSON ESTRUTURADO (para processamento por IA)
  // =========================================================
  const jsonEstruturado = JSON.stringify({
    _metadata: {
      versao: '1.0',
      tipo: 'ENTREVISTA_FILIACAO',
      candidaturaId,
      dataEnvio,
      processadoEm: new Date().toISOString(),
    },
    analise: {
      status: scoring.status,
      pontuacao: {
        total: scoring.pontuacaoTotal,
        maximo: scoring.pontuacaoMaxima,
        percentual: scoring.percentual,
      },
      categorias: scoring.categorias,
      alertas: scoring.alertas,
      destaques: scoring.destaques,
    },
    candidato: {
      identificacao: {
        nomeCompleto: `${dadosPessoais.nome} ${dadosPessoais.ultimoNome}`,
        email: dadosPessoais.email,
        telefone: dadosPessoais.telefone,
        cpf: dadosPessoais.cpf,
        dataNascimento: dadosPessoais.dataNascimento,
      },
      endereco: {
        logradouro: dadosPessoais.endereco,
        complemento: dadosPessoais.complemento || null,
        cidade: dadosPessoais.cidade,
        estado: dadosPessoais.estado,
        cep: dadosPessoais.cep,
      },
    },
    respostas: {
      compromisso: {
        disposicaoEstudar: perguntas.disposicaoEstudar,
        proponhoPraticar: perguntas.proponhoPraticar,
        comprometoEstatutos: perguntas.comprometoEstatutos,
      },
      alinhamentoEspiritual: {
        acreditaDeus: perguntas.acreditaDeus,
        compreendoConhecimento: perguntas.compreendoConhecimento,
        valorizaJornada: perguntas.valorizaJornada,
      },
      valoresEtica: {
        respeitaDiversidade: perguntas.respeitaDiversidade,
        respeitaLeis: perguntas.respeitaLeis,
        entendimentoTaxa: perguntas.entendimentoTaxa,
      },
      perfilComportamental: {
        reacaoDesafios: perguntas.reacaoDesafios,
        lidaInformacoes: perguntas.lidaInformacoes,
        qualidadesIdentifica: perguntas.qualidadesIdentifica,
      },
      informacoesAdicionais: {
        dependentesMenores: perguntas.dependentesMenores,
        ordemTradicional: perguntas.ordemTradicional,
        ordemTradicionalQuais: perguntas.ordemTradicionalQuais || null,
      },
    },
    lgpd: {
      aceitou: perguntas.aceitaLGPD,
      dataAceite: dataEnvio,
    },
  }, null, 2)
  
  // =========================================================
  // TEXTO PLANO
  // =========================================================
  const textoPlano = `
================================================================================
                    ENTREVISTA DE FILIAÇÃO - CAOSTOLOGIA
================================================================================

ID: ${candidaturaId}
Data: ${new Date(dataEnvio).toLocaleString('pt-BR')}

================================================================================
                              ANÁLISE AUTOMÁTICA
================================================================================

${gerarResumoParaIA(scoring)}

================================================================================
                           DADOS DO CANDIDATO
================================================================================

IDENTIFICAÇÃO:
Nome Completo: ${dadosPessoais.nome} ${dadosPessoais.ultimoNome}
Email: ${dadosPessoais.email}
Telefone: ${dadosPessoais.telefone}
CPF: ${dadosPessoais.cpf}
Data de Nascimento: ${dadosPessoais.dataNascimento}

CURSO DE INICIAÇÃO:
Local do Princípio 1: ${dadosPessoais.cidadeIniciacao === 'brasilia' ? 'Brasília - DF' : dadosPessoais.cidadeIniciacao === 'sao_paulo' ? 'São Paulo - SP' : 'Goiânia - GO'}

ENDEREÇO:
${dadosPessoais.endereco}${dadosPessoais.complemento ? `, ${dadosPessoais.complemento}` : ''}
${dadosPessoais.cidade} - ${dadosPessoais.estado}
CEP: ${dadosPessoais.cep}

================================================================================
                              RESPOSTAS
================================================================================

COMPROMISSO:
1. Disposição para estudar: ${perguntas.disposicaoEstudar}
2. Propõe-se a praticar: ${perguntas.proponhoPraticar}
3. Compromete-se com estatutos: ${perguntas.comprometoEstatutos}

ALINHAMENTO ESPIRITUAL:
4. Acredita em Deus/Ser Superior: ${perguntas.acreditaDeus}
5. Compreende conhecimento sagrado: ${perguntas.compreendoConhecimento}
6. O que valoriza na jornada: ${perguntas.valorizaJornada}

VALORES E ÉTICA:
7. Respeita diversidade: ${perguntas.respeitaDiversidade}
8. Respeita leis do país: ${perguntas.respeitaLeis}
9. Entendimento sobre taxa: ${perguntas.entendimentoTaxa}

PERFIL COMPORTAMENTAL:
10. Reação a desafios: ${perguntas.reacaoDesafios}
11. Como lida com informações novas: ${perguntas.lidaInformacoes}
12. Qualidade que mais se identifica: ${perguntas.qualidadesIdentifica}

INFORMAÇÕES ADICIONAIS:
13. Possui dependentes menores: ${perguntas.dependentesMenores}
14. Vinculado a ordem tradicional: ${perguntas.ordemTradicional}
${perguntas.ordemTradicionalQuais ? `    Quais: ${perguntas.ordemTradicionalQuais}` : ''}

ORIGEM DO CANDIDATO:
15. Como conheceu a Ordem: ${formatarComoConheceuEmail(perguntas.comoConheceu, perguntas.indicadoPor)}

LGPD:
Aceitou termos: ${perguntas.aceitaLGPD ? 'SIM' : 'NÃO'}
Data do aceite: ${new Date(dataEnvio).toLocaleString('pt-BR')}

================================================================================
                              JSON PARA IA
================================================================================

${jsonEstruturado}

================================================================================
                              FIM DO RELATÓRIO
================================================================================
`.trim()

  // =========================================================
  // HTML
  // =========================================================
  const statusColor = {
    'APROVADO': '#22C55E',
    'ANALISE_MANUAL': '#F59E0B',
    'REPROVADO': '#EF4444',
  }
  
  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: 'Segoe UI', Arial, sans-serif; background: #F5F0E8; color: #1F2937; margin: 0; padding: 20px; }
    .container { max-width: 800px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; border: 1px solid #E5DFD4; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
    .header { background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0; }
    .header h1 { color: #FFF; margin: 0; font-size: 24px; text-shadow: 0 1px 2px rgba(0,0,0,0.2); }
    .header p { color: rgba(255,255,255,0.9); margin: 10px 0 0; }
    .status-badge { display: inline-block; padding: 8px 20px; border-radius: 20px; font-weight: bold; margin-top: 15px; color: #FFF; }
    .content { padding: 30px; }
    .section { margin-bottom: 30px; }
    .section-title { color: #B8960B; font-size: 18px; margin-bottom: 15px; border-bottom: 1px solid #E5DFD4; padding-bottom: 10px; }
    .score-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-bottom: 20px; }
    .score-card { background: #FBF9F6; padding: 15px; border-radius: 8px; text-align: center; border: 1px solid #E5DFD4; }
    .score-value { font-size: 24px; font-weight: bold; color: #B8960B; }
    .score-label { font-size: 12px; color: #6B7280; }
    .progress-bar { background: #E5DFD4; height: 8px; border-radius: 4px; overflow: hidden; margin-top: 8px; }
    .progress-fill { height: 100%; background: linear-gradient(90deg, #B8960B, #D4AF37); }
    .info-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #E5DFD4; }
    .info-label { color: #6B7280; }
    .info-value { color: #1F2937; font-weight: 500; }
    .alert { background: #FEF2F2; color: #B91C1C; padding: 10px 14px; border-radius: 6px; margin: 5px 0; font-size: 14px; border-left: 4px solid #EF4444; }
    .destaque { background: #F0FDF4; color: #15803D; padding: 10px 14px; border-radius: 6px; margin: 5px 0; font-size: 14px; border-left: 4px solid #22C55E; }
    .json-block { background: #F5F0E8; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 11px; overflow-x: auto; white-space: pre-wrap; color: #6B7280; border: 1px solid #E5DFD4; }
    .footer { text-align: center; padding: 20px; color: #9CA3AF; font-size: 12px; background: #F5F0E8; border-radius: 0 0 12px 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Entrevista de Filiação</h1>
      <p>Caostologia</p>
      <div class="status-badge" style="background: ${statusColor[scoring.status]}">
        ${scoring.status.replace('_', ' ')} - ${scoring.percentual}%
      </div>
    </div>
    
    <div class="content">
      <!-- Resumo -->
      <div class="section">
        <div class="score-grid">
          <div class="score-card">
            <div class="score-value">${scoring.pontuacaoTotal}/${scoring.pontuacaoMaxima}</div>
            <div class="score-label">Pontuação Total</div>
          </div>
          <div class="score-card">
            <div class="score-value">${scoring.percentual}%</div>
            <div class="score-label">Percentual</div>
          </div>
        </div>
        
        <!-- Barras de progresso por categoria -->
        <div class="score-card" style="margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: #4B5563;">
            <span>Compromisso</span>
            <span style="font-weight: 600; color: #B8960B;">${scoring.categorias.compromisso.pontos}/${scoring.categorias.compromisso.maximo}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(scoring.categorias.compromisso.pontos / scoring.categorias.compromisso.maximo) * 100}%"></div>
          </div>
        </div>
        <div class="score-card" style="margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: #4B5563;">
            <span>Alinhamento Espiritual</span>
            <span style="font-weight: 600; color: #B8960B;">${scoring.categorias.alinhamento.pontos}/${scoring.categorias.alinhamento.maximo}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(scoring.categorias.alinhamento.pontos / scoring.categorias.alinhamento.maximo) * 100}%"></div>
          </div>
        </div>
        <div class="score-card" style="margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: #4B5563;">
            <span>Valores e Ética</span>
            <span style="font-weight: 600; color: #B8960B;">${scoring.categorias.valores.pontos}/${scoring.categorias.valores.maximo}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(scoring.categorias.valores.pontos / scoring.categorias.valores.maximo) * 100}%"></div>
          </div>
        </div>
        <div class="score-card" style="margin-bottom: 10px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: #4B5563;">
            <span>Perfil Comportamental</span>
            <span style="font-weight: 600; color: #B8960B;">${scoring.categorias.perfil.pontos}/${scoring.categorias.perfil.maximo}</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${(scoring.categorias.perfil.pontos / scoring.categorias.perfil.maximo) * 100}%"></div>
          </div>
        </div>
      </div>
      
      <!-- Alertas e Destaques -->
      ${scoring.alertas.length > 0 ? `
      <div class="section">
        <h3 class="section-title">⚠️ Alertas</h3>
        ${scoring.alertas.map(a => `<div class="alert">${a}</div>`).join('')}
      </div>
      ` : ''}
      
      ${scoring.destaques.length > 0 ? `
      <div class="section">
        <h3 class="section-title">✅ Destaques Positivos</h3>
        ${scoring.destaques.map(d => `<div class="destaque">${d}</div>`).join('')}
      </div>
      ` : ''}
      
      <!-- Dados do Candidato -->
      <div class="section">
        <h3 class="section-title">👤 Dados do Candidato</h3>
        <div class="info-row"><span class="info-label">Nome</span><span class="info-value">${dadosPessoais.nome} ${dadosPessoais.ultimoNome}</span></div>
        <div class="info-row"><span class="info-label">Email</span><span class="info-value">${dadosPessoais.email}</span></div>
        <div class="info-row"><span class="info-label">Telefone</span><span class="info-value">${dadosPessoais.telefone}</span></div>
        <div class="info-row"><span class="info-label">CPF</span><span class="info-value">${dadosPessoais.cpf}</span></div>
        <div class="info-row"><span class="info-label">Data Nasc.</span><span class="info-value">${dadosPessoais.dataNascimento}</span></div>
        <div class="info-row"><span class="info-label">Cidade/UF</span><span class="info-value">${dadosPessoais.cidade} - ${dadosPessoais.estado}</span></div>
      </div>
      
      <!-- JSON para IA -->
      <div class="section">
        <h3 class="section-title">🤖 JSON Estruturado (para IA)</h3>
        <div class="json-block">${jsonEstruturado}</div>
      </div>
    </div>
    
    <div class="footer">
      ID: ${candidaturaId} | Enviado em: ${new Date(dataEnvio).toLocaleString('pt-BR')}
    </div>
  </div>
</body>
</html>
  `.trim()
  
  return {
    assunto,
    textoPlano,
    html,
    jsonEstruturado,
  }
}

/**
 * Cria o transporter do nodemailer
 */
async function criarTransporter() {
  const host = process.env.SMTP_HOST
  const user = process.env.SMTP_USER
  const pass = process.env.SMTP_PASS
  const port = parseInt(process.env.SMTP_PORT || '587')

  console.log('=== CONFIGURAÇÃO SMTP ===')
  console.log('Host:', host || '(não configurado)')
  console.log('Port:', port)
  console.log('User:', user || '(não configurado)')
  console.log('Pass:', pass ? '***configurado***' : '(não configurado)')
  console.log('========================')

  if (!host || !user || !pass) {
    console.log('❌ SMTP não configurado completamente')
    return null
  }
  
  const nodemailer = await import('nodemailer')
  
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass,
    },
    // Configurações adicionais para Hostinger
    tls: {
      rejectUnauthorized: false // Necessário para alguns servidores
    }
  })

  // Verificar conexão
  try {
    await transporter.verify()
    console.log('✅ Conexão SMTP verificada com sucesso!')
  } catch (error) {
    console.error('❌ Erro ao verificar conexão SMTP:', error)
    throw error
  }

  return transporter
}

/**
 * Envia o email usando a API do servidor
 * (Implementação real requer nodemailer ou serviço de email)
 */
export async function enviarEmailCandidatura(data: CandidaturaData): Promise<{ success: boolean; error?: string }> {
  const emailContent = gerarEmailParaIA(data)
  
  // Em produção, use nodemailer ou um serviço como SendGrid, Resend, etc.
  // Por enquanto, logamos o email para debug
  console.log('====== EMAIL GERADO ======')
  console.log('Para:', process.env.EMAIL_TO || 'contato@caostologia.com.br')
  console.log('Assunto:', emailContent.assunto)
  console.log('========================')
  
  // Simular envio (substitua por implementação real)
  try {
    const transporter = await criarTransporter()
    
    if (transporter) {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'contato@caostologia.com.br',
        to: process.env.EMAIL_TO || 'contato@caostologia.com.br',
        subject: emailContent.assunto,
        text: emailContent.textoPlano,
        html: emailContent.html,
      })
      
      return { success: true }
    }
    
    // Sem SMTP configurado, apenas log
    console.log('SMTP não configurado. Email não enviado.')
    console.log('Configure as variáveis SMTP_HOST, SMTP_USER, SMTP_PASS no .env.local')
    return { success: true } // Retorna sucesso mesmo sem enviar (para dev)
    
  } catch (error) {
    console.error('Erro ao enviar email:', error)
    return { 
      success: false, 
      error: error instanceof Error ? error.message : 'Erro desconhecido' 
    }
  }
}

/**
 * Dados do candidato para email de boas-vindas
 */
export interface DadosCandidatoAprovado {
  nome: string
  email: string
  candidaturaId: string
}

export interface DadosContato {
  nome: string
  email: string
  assunto: string
  mensagem: string
}

/**
 * Gera o email de boas-vindas para candidato aprovado
 * Tema claro elegante com tons dourados
 */
export function gerarEmailBoasVindas(dados: DadosCandidatoAprovado): {
  assunto: string
  textoPlano: string
  html: string
} {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://caostologia.com.br'
  const linkPagamento = `${appUrl}/pagamento/matricula`
  const logoUrl = `${appUrl}/images/shared/logo.png`
  
  const assunto = `Bem-vindo(a) à Caostologia, ${dados.nome}!`
  
  const textoPlano = `
Prezado(a) ${dados.nome},

É com grande satisfação que comunicamos que sua entrevista de filiação à Caostologia foi APROVADA!

Você foi escolhido(a) para fazer parte de uma jornada única de autoconhecimento e evolução espiritual.

================================================================================
                              SOBRE A CAOSTOLOGIA
================================================================================

A Caostologia é um santuário de conhecimento, onde o antigo e o moderno convergem
em uma busca incessante pelo desenvolvimento das faculdades mentais e espirituais.

Como uma ordem de cunho filosófico iniciático, nosso objetivo é guiar os buscadores
através dos mistérios que têm intrigado a humanidade desde tempos imemoriais.

================================================================================
                              PRÓXIMOS PASSOS
================================================================================

Para dar continuidade ao seu processo de iniciação, é necessário efetuar o pagamento 
da taxa de matrícula iniciática:

1. Acesse: ${linkPagamento}
2. Efetue o pagamento da taxa de matrícula iniciática iniciática: R$ 497,00
3. Após a confirmação, você receberá as informações sobre o curso de iniciação de 3 dias

A taxa de matrícula iniciática dá acesso ao curso presencial de iniciação, onde você será 
introduzido aos fundamentos da Ordem e iniciará sua jornada na Câmara dos Fundamentos.

================================================================================
                              O QUE ESPERAR
================================================================================

Durante os 3 dias de iniciação, você irá:

• Conhecer os princípios fundamentais do Hermetismo
• Iniciar práticas de desenvolvimento mental
• Conectar-se com outros buscadores do conhecimento
• Receber orientação personalizada para sua jornada

================================================================================

Estamos ansiosos para recebê-lo(a) em nossa fraternidade!

Fraternalmente,
Caostologia

---
Este email foi enviado automaticamente. Para dúvidas, entre em contato pelo site.
Protocolo: ${dados.candidaturaId}
  `.trim()

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Bem-vindo à Caostologia</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Georgia', 'Times New Roman', serif; background-color: #F5F0E8;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F5F0E8; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);">
          
          <!-- Header com Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); padding: 35px 30px; text-align: center;">
              <!-- Logo -->
              <img src="${logoUrl}" alt="Caostologia" width="160" style="max-width: 160px; height: auto; margin-bottom: 15px; filter: brightness(0) invert(1);" />
              
              <!-- Linha decorativa -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 15px 0;">
                <tr>
                  <td style="height: 1px; background: linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%);"></td>
                </tr>
              </table>
              
              <!-- Badge de Aprovação -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 auto;">
                <tr>
                  <td style="background: #22c55e; color: #ffffff; padding: 10px 30px; border-radius: 25px; font-size: 12px; font-weight: bold; letter-spacing: 2px; text-transform: uppercase;">
                    ✓ ENTREVISTA APROVADA
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Conteúdo Principal -->
          <tr>
            <td style="padding: 40px 35px;">
              
              <!-- Saudação -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 25px;">
                <tr>
                  <td style="border-left: 4px solid #B8960B; padding-left: 18px;">
                    <p style="margin: 0; font-size: 22px; color: #B8960B; font-weight: normal;">
                      Prezado(a) <strong style="color: #1F2937;">${dados.nome}</strong>,
                    </p>
                  </td>
                </tr>
              </table>
              
              <!-- Mensagem Principal -->
              <p style="color: #374151; font-size: 15px; line-height: 1.8; margin: 0 0 18px;">
                É com grande satisfação que comunicamos que sua <strong style="color: #B8960B;">entrevista de filiação</strong> à Caostologia foi <strong style="color: #22c55e;">APROVADA</strong>!
              </p>
              
              <p style="color: #6B7280; font-size: 14px; line-height: 1.8; margin: 0 0 30px;">
                Você foi escolhido(a) para fazer parte de uma jornada única de autoconhecimento e evolução espiritual. A Caostologia é um santuário de conhecimento, onde o antigo e o moderno convergem em uma busca incessante pelo desenvolvimento das faculdades mentais e espirituais.
              </p>
              
              <!-- Seção Próximos Passos -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #FBF9F6; border: 1px solid #E5DFD4; border-radius: 12px; margin-bottom: 30px;">
                <tr>
                  <td style="padding: 25px;">
                    <p style="margin: 0 0 18px; color: #B8960B; font-size: 16px; font-weight: bold;">
                      ✦ Próximos Passos
                    </p>
                    
                    <!-- Passo 1 -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                      <tr>
                        <td width="36" valign="top">
                          <div style="width: 28px; height: 28px; background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); border-radius: 50%; text-align: center; line-height: 28px; color: #ffffff; font-weight: bold; font-size: 13px;">1</div>
                        </td>
                        <td style="color: #4B5563; font-size: 14px; padding-top: 4px;">
                          Acesse a página de pagamento clicando no botão abaixo
                        </td>
                      </tr>
                    </table>
                    
                    <!-- Passo 2 -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                      <tr>
                        <td width="36" valign="top">
                          <div style="width: 28px; height: 28px; background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); border-radius: 50%; text-align: center; line-height: 28px; color: #ffffff; font-weight: bold; font-size: 13px;">2</div>
                        </td>
                        <td style="color: #4B5563; font-size: 14px; padding-top: 4px;">
                          Efetue o pagamento da taxa de matrícula iniciática
                        </td>
                      </tr>
                    </table>
                    
                    <!-- Passo 3 -->
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td width="36" valign="top">
                          <div style="width: 28px; height: 28px; background: #22c55e; border-radius: 50%; text-align: center; line-height: 28px; color: #ffffff; font-weight: bold; font-size: 13px;">3</div>
                        </td>
                        <td style="color: #4B5563; font-size: 14px; padding-top: 4px;">
                          Aguarde o contato com as informações do curso de iniciação
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <!-- Botão CTA -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom: 12px;">
                <tr>
                  <td align="center">
                    <a href="${linkPagamento}" style="display: inline-block; background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); color: #ffffff !important; text-decoration: none; padding: 16px 45px; border-radius: 8px; font-weight: bold; font-size: 14px; letter-spacing: 1px; box-shadow: 0 4px 15px rgba(184, 150, 11, 0.3);">
                      EFETUAR PAGAMENTO DA MATRÍCULA
                    </a>
                  </td>
                </tr>
              </table>
              
              <!-- Preço -->
              <p style="text-align: center; color: #6B7280; font-size: 13px; margin: 0 0 30px;">
                Taxa de Matrícula Iniciática: <strong style="color: #B8960B; font-size: 20px;">R$ 497,00</strong>
              </p>
              
              <!-- Linha Divisória -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 30px 0;">
                <tr>
                  <td style="height: 1px; background: linear-gradient(90deg, transparent 0%, #E5DFD4 50%, transparent 100%);"></td>
                </tr>
              </table>
              
              <!-- Assinatura -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top: 1px solid #E5DFD4; padding-top: 25px; text-align: center;">
                <tr>
                  <td>
                    <p style="color: #6B7280; font-size: 14px; font-style: italic; margin: 0 0 8px;">
                      Estamos ansiosos para recebê-lo(a) em nossa fraternidade!
                    </p>
                    <p style="color: #6B7280; font-size: 13px; margin: 0 0 12px;">Fraternalmente,</p>
                    <p style="color: #B8960B; font-size: 18px; font-weight: bold; letter-spacing: 2px; margin: 0;">
                      CAOSTOLOGIA
                    </p>
                  </td>
                </tr>
              </table>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: #F5F0E8; padding: 22px 25px; text-align: center; border-top: 1px solid #E5DFD4;">
              <p style="color: #9CA3AF; font-size: 11px; margin: 0 0 6px;">
                Este email foi enviado automaticamente.
              </p>
              <p style="color: #9CA3AF; font-size: 11px; margin: 0 0 12px;">
                Para dúvidas, acesse <a href="${appUrl}/contato" style="color: #B8960B; text-decoration: none;">nossa página de contato</a>.
              </p>
              <p style="color: #D1D5DB; font-size: 10px; margin: 0; padding-top: 12px; border-top: 1px solid #E5DFD4;">
                Protocolo: ${dados.candidaturaId}
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()

  return {
    assunto,
    textoPlano,
    html,
  }
}

/**
 * Envia email de boas-vindas para candidato aprovado
 */
export async function enviarEmailBoasVindas(dados: DadosCandidatoAprovado): Promise<{ success: boolean; error?: string; smtpConfigured?: boolean }> {
  const emailContent = gerarEmailBoasVindas(dados)
  
  console.log('====== EMAIL BOAS-VINDAS ======')
  console.log('Para:', dados.email)
  console.log('Assunto:', emailContent.assunto)
  console.log('===============================')
  
  try {
    const transporter = await criarTransporter()
    
    if (transporter) {
      const fromEmail = process.env.EMAIL_FROM || process.env.SMTP_USER || 'contato@caostologia.com.br'
      
      console.log('Enviando email de:', fromEmail)
      console.log('Enviando email para:', dados.email)
      
      const info = await transporter.sendMail({
        from: `"Caostologia" <${fromEmail}>`,
        to: dados.email,
        subject: emailContent.assunto,
        text: emailContent.textoPlano,
        html: emailContent.html,
      })
      
      console.log('✅ Email de boas-vindas enviado com sucesso!')
      console.log('Message ID:', info.messageId)
      console.log('Response:', info.response)
      
      return { success: true, smtpConfigured: true }
    }
    
    // Sem SMTP configurado
    console.log('⚠️ SMTP não configurado. Email de boas-vindas NÃO enviado.')
    return { success: false, error: 'SMTP não configurado', smtpConfigured: false }
    
  } catch (error) {
    console.error('❌ Erro ao enviar email de boas-vindas:', error)
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
    return { 
      success: false, 
      error: errorMessage,
      smtpConfigured: true 
    }
  }
}

/**
 * Gera template de email de notificação de contato para o sistema
 */
function gerarEmailNotificacaoContato(dados: DadosContato) {
  const assunto = `📧 [CONTATO] ${dados.assunto}`
  
  const textoPlano = `
NOVA MENSAGEM DE CONTATO RECEBIDA
===================================

De: ${dados.nome}
Email: ${dados.email}
Assunto: ${dados.assunto}

MENSAGEM:
${dados.mensagem}

===================================
Data: ${new Date().toLocaleString('pt-BR')}
  `.trim()

  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nova Mensagem de Contato</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', 'Segoe UI', Arial, sans-serif; background: #F5F0E8;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F5F0E8; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); padding: 35px 30px; text-align: center;">
              <h1 style="color: #FFFFFF; font-family: 'Cinzel', 'Georgia', serif; font-size: 28px; margin: 0 0 10px; letter-spacing: 2px;">
                📧 NOVA MENSAGEM
              </h1>
              <p style="color: rgba(255, 255, 255, 0.95); margin: 0; font-size: 15px;">
                Caostologia - Sistema de Contato
              </p>
            </td>
          </tr>

          <!-- Informações do Remetente -->
          <tr>
            <td style="padding: 30px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #FBF9F6; border: 1px solid #E5DFD4; border-radius: 12px; margin-bottom: 25px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0 0 12px; color: #B8960B; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                      Remetente
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding: 6px 0; color: #6B7280; font-size: 14px;">
                          <strong style="color: #4B5563;">Nome:</strong> ${dados.nome}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #6B7280; font-size: 14px;">
                          <strong style="color: #4B5563;">Email:</strong> <a href="mailto:${dados.email}" style="color: #B8960B; text-decoration: none;">${dados.email}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0; color: #6B7280; font-size: 14px;">
                          <strong style="color: #4B5563;">Assunto:</strong> ${dados.assunto}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- Mensagem -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #FFFFFF; border: 2px solid #B8960B; border-radius: 12px;">
                <tr>
                  <td style="padding: 25px;">
                    <p style="margin: 0 0 12px; color: #B8960B; font-size: 14px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px;">
                      Mensagem
                    </p>
                    <div style="color: #4B5563; font-size: 15px; line-height: 1.7; white-space: pre-wrap;">
${dados.mensagem}
                    </div>
                  </td>
                </tr>
              </table>

              <!-- Botão de Resposta -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 25px;">
                <tr>
                  <td align="center">
                    <a href="mailto:${dados.email}?subject=Re: ${encodeURIComponent(dados.assunto)}" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); color: #FFFFFF; text-decoration: none; border-radius: 8px; font-weight: bold; font-size: 15px; box-shadow: 0 4px 12px rgba(184, 150, 11, 0.3);">
                      ✉️ Responder por Email
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: #FBF9F6; padding: 25px; text-align: center; border-top: 1px solid #E5DFD4;">
              <p style="color: #9CA3AF; font-size: 12px; margin: 0;">
                Recebido em ${new Date().toLocaleString('pt-BR')}
              </p>
              <p style="color: #6B7280; font-size: 13px; margin: 8px 0 0; font-family: 'Cinzel', serif; letter-spacing: 2px;">
                CAOSTOLOGIA
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()

  return { assunto, textoPlano, html }
}

/**
 * Gera template de confirmação de contato para o usuário
 */
function gerarEmailConfirmacaoContato(dados: DadosContato) {
  const assunto = `Recebemos sua mensagem - Caostologia`
  
  const textoPlano = `
Olá, ${dados.nome}!

Recebemos sua mensagem e agradecemos pelo contato.

RESUMO DA SUA MENSAGEM:
Assunto: ${dados.assunto}

Nossa equipe analisará sua solicitação e retornará em breve para o email ${dados.email}.

Fraternalmente,
Caostologia
  `.trim()

  const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Confirmação de Contato</title>
</head>
<body style="margin: 0; padding: 0; font-family: 'Inter', 'Segoe UI', Arial, sans-serif; background-color: #F5F0E8;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F5F0E8; padding: 40px 15px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);">
          
          <!-- Header com Logo -->
          <tr>
            <td style="background: linear-gradient(135deg, #B8960B 0%, #D4AF37 100%); padding: 35px 30px; text-align: center;">
              <h1 style="color: #FFFFFF; font-family: 'Cinzel', 'Georgia', serif; font-size: 26px; margin: 0 0 10px; letter-spacing: 2px;">
                ✓ MENSAGEM RECEBIDA
              </h1>
              <p style="color: rgba(255, 255, 255, 0.95); margin: 0; font-size: 15px;">
                Caostologia
              </p>
            </td>
          </tr>

          <!-- Conteúdo Principal -->
          <tr>
            <td style="padding: 40px 30px;">
              <p style="color: #4B5563; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">
                Olá, <strong style="color: #B8960B;">${dados.nome}</strong>!
              </p>
              
              <p style="color: #4B5563; font-size: 16px; line-height: 1.6; margin: 0 0 25px;">
                Recebemos sua mensagem e agradecemos pelo contato.
              </p>

              <!-- Card com resumo -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #FBF9F6; border-left: 4px solid #B8960B; border-radius: 8px; margin-bottom: 25px;">
                <tr>
                  <td style="padding: 20px;">
                    <p style="margin: 0 0 8px; color: #B8960B; font-size: 13px; font-weight: bold; text-transform: uppercase;">
                      Sua mensagem
                    </p>
                    <p style="margin: 0; color: #6B7280; font-size: 14px;">
                      <strong>Assunto:</strong> ${dados.assunto}
                    </p>
                  </td>
                </tr>
              </table>

              <p style="color: #4B5563; font-size: 15px; line-height: 1.6; margin: 0 0 25px;">
                Nossa equipe analisará sua solicitação e retornará em breve para o email <strong style="color: #B8960B;">${dados.email}</strong>.
              </p>

              <!-- Divisor -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin: 30px 0;">
                <tr>
                  <td style="height: 1px; background: linear-gradient(90deg, transparent 0%, #E5DFD4 50%, transparent 100%);"></td>
                </tr>
              </table>

              <!-- Informações de Contato -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background: #FBF9F6; border-radius: 12px; padding: 20px;">
                <tr>
                  <td>
                    <p style="margin: 0 0 12px; color: #B8960B; font-size: 13px; font-weight: bold;">
                      🔍 Outras Formas de Contato
                    </p>
                    <p style="margin: 6px 0; color: #6B7280; font-size: 14px;">
                      <strong>Email:</strong> <a href="mailto:contato@caostologia.com.br" style="color: #B8960B; text-decoration: none;">contato@caostologia.com.br</a>
                    </p>
                    <p style="margin: 6px 0; color: #6B7280; font-size: 14px;">
                      <strong>Site:</strong> <a href="https://caostologia.com.br" style="color: #B8960B; text-decoration: none;">caostologia.com.br</a>
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Assinatura -->
          <tr>
            <td style="padding: 30px; border-top: 1px solid #E5DFD4; text-align: center;">
              <p style="color: #6B7280; font-size: 14px; font-style: italic; margin: 0 0 8px;">
                Aguardamos seu retorno em breve!
              </p>
              <p style="color: #6B7280; font-size: 13px; margin: 0 0 12px;">Fraternalmente,</p>
              <p style="color: #B8960B; font-size: 18px; font-weight: bold; letter-spacing: 2px; margin: 0; font-family: 'Cinzel', serif;">
                CAOSTOLOGIA
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background: #FBF9F6; padding: 20px; text-align: center;">
              <p style="color: #9CA3AF; font-size: 11px; margin: 0 0 8px;">
                Este é um email automático de confirmação. Por favor, não responda.
              </p>
              <p style="color: #9CA3AF; font-size: 11px; margin: 0;">
                © ${new Date().getFullYear()} Caostologia - Todos os direitos reservados
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
  `.trim()

  return { assunto, textoPlano, html }
}

/**
 * Envia emails de contato (notificação para sistema e confirmação para usuário)
 */
export async function enviarEmailsContato(dados: DadosContato): Promise<{
  success: boolean
  error?: string
  smtpConfigured?: boolean
  emailSistemaEnviado?: boolean
  emailConfirmacaoEnviado?: boolean
}> {
  try {
    const transporter = await criarTransporter()
    
    if (!transporter) {
      console.warn('⚠️ SMTP não configurado - emails não serão enviados')
      return { success: false, error: 'SMTP não configurado', smtpConfigured: false }
    }

    const fromEmail = process.env.EMAIL_FROM || 'contato@caostologia.com.br'
    const toEmail = process.env.EMAIL_TO || 'contato@caostologia.com.br'

    console.log('====== ENVIANDO EMAILS DE CONTATO ======')
    console.log('De (remetente):', dados.email)
    console.log('Nome:', dados.nome)
    console.log('Assunto:', dados.assunto)
    console.log('========================================')

    // 1. Email de notificação para o sistema
    const emailNotificacao = gerarEmailNotificacaoContato(dados)
    console.log('📧 Enviando notificação para:', toEmail)
    
    const infoSistema = await transporter.sendMail({
      from: `"Sistema Caostologia" <${fromEmail}>`,
      to: toEmail,
      subject: emailNotificacao.assunto,
      text: emailNotificacao.textoPlano,
      html: emailNotificacao.html,
      replyTo: dados.email, // Responder direto para o remetente
    })

    console.log('✅ Email de notificação enviado!')
    console.log('Message ID:', infoSistema.messageId)

    // 2. Email de confirmação para o usuário
    const emailConfirmacao = gerarEmailConfirmacaoContato(dados)
    console.log('📧 Enviando confirmação para:', dados.email)
    
    const infoUsuario = await transporter.sendMail({
      from: `"Caostologia" <${fromEmail}>`,
      to: dados.email,
      subject: emailConfirmacao.assunto,
      text: emailConfirmacao.textoPlano,
      html: emailConfirmacao.html,
    })

    console.log('✅ Email de confirmação enviado!')
    console.log('Message ID:', infoUsuario.messageId)
    console.log('========================================')

    return {
      success: true,
      smtpConfigured: true,
      emailSistemaEnviado: true,
      emailConfirmacaoEnviado: true,
    }
  } catch (error) {
    console.error('❌ Erro ao enviar emails de contato:', error)
    const errorMessage = error instanceof Error ? error.message : 'Erro desconhecido'
    return {
      success: false,
      error: errorMessage,
      smtpConfigured: true,
    }
  }
}
