'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { PageTransition, AnimatedContainer } from '@/components/animations'
import { FloatingOrb, NoiseOverlay } from '@/components/effects'

interface FundadorContent {
  nome: string
  titulo: string
  foto_principal_url: string | null
  foto_secundaria_url: string | null
  foto_cesh_url: string | null
  introducao: string | null
  origem_formacao: string | null
  processamento_mental: string | null
  producao_intelectual: string | null
  escolas_misterio: string | null
  dor_proposito: string | null
  caostologia: string | null
  cesh: string | null
  obra_continuidade: string | null
  principio_orientador: string | null
  citacao_destaque: string | null
}

// Helper para split seguro
const safeSplit = (text: string | null | undefined, separator: string = '\n\n'): string[] => {
  if (!text) return []
  return text.split(separator)
}

// Conteudo padrao (fallback)
const defaultContent: FundadorContent = {
  nome: 'Dr. Diego de Araujo',
  titulo: 'Cientista, filosofo, escritor, palestrante e idealizador do CESH \u2013 Centro de Excelencia da Saude Humana e da Caostologia.',
  foto_principal_url: null,
  foto_secundaria_url: null,
  foto_cesh_url: null,
  introducao: `Dr. Diego de Araujo e um pesquisador independente da mente humana, da consciencia e dos processos de regeneracao integral do ser. Sua trajetoria demonstra, de forma consistente e aplicada, que o ser humano nao e apenas produto do meio, mas um agente capaz de reorganizar a propria realidade quando compreende seus mecanismos internos, suas herancas psiquicas e sua responsabilidade consciente.

Sua obra nao nasce de uma instituicao, nem de um sistema pronto, mas de um processo continuo de investigacao profunda da condicao humana, iniciado ainda na infancia e amadurecido ao longo de decadas de observacao, estudo, dor, ruptura e reorganizacao.`,
  origem_formacao: `Nascido em 10 de junho de 1983, na cidade de Goiania (Brasil), filho de Augusto de Araujo e Marta Morais, Dr. Diego demonstrou desde cedo um olhar questionador sobre a existencia, o comportamento humano e os sistemas de crenca.

Aos 9 anos de idade, em contato com o ambiente religioso, passou a questionar narrativas fundamentais da tradicao, como a genealogia de Adao e Eva e o proprio conceito de escolha consciente. Seu questionamento nao era de confronto, mas de logica: como seres que nao conheciam o bem e o mal poderiam compreender plenamente o sentido da escolha? Esse ponto tornou-se um dos primeiros eixos de sua investigacao sobre consciencia, linguagem e responsabilidade.

Durante a infancia e adolescencia, estudou artes, musica, teatro, filosofia, culturas antigas e sistemas simbolicos, formando uma base multidisciplinar que mais tarde se tornaria essencial para a organizacao de seu pensamento.`,
  processamento_mental: `Entre os 14 e 16 anos, atravessou um periodo intenso de dores internas e conflitos profundos. Foi nesse contexto que nasceu aquilo que mais tarde seria denominado Processamento Mental.

Esse processo nao surgiu como metodo terapeutico, mas como uma necessidade vital de compreensao da mente humana. Dr. Diego percebeu lacunas claras entre a psicanalise, a filosofia e as abordagens tradicionais de desenvolvimento pessoal. Havia algo alem \u2014 um campo aberto onde a mente podia ser observada, reorganizada e expandida sem repressao ou dogma.

A partir dessa constatacao, iniciou a estruturacao de um sistema autoral que investiga: padroes mentais recorrentes, registros emocionais profundos, memorias corporais e celulares, herancas psiquicas transmitidas ao longo das geracoes, e cadeias inconscientes de supressao enraizadas no DNA.

Esse trabalho deu origem aos tres estagios do Processamento Mental, que compreendem a mente como um campo estruturavel, capaz de reorganizacao consciente e integrada.`,
  producao_intelectual: `Ao longo de sua trajetoria, Dr. Diego produziu:
\u2022 mais de 500 trabalhos escritos, entre registros tecnicos, filosoficos e literarios;
\u2022 mais de 200 palestras gravadas, que fundamentam tecnologias hoje aplicadas;
\u2022 registros em forma de livros, tanto no genero ficcao simbolica quanto filosofia aplicada, atualmente em organizacao editorial.

Durante mais de 12 anos, conduziu grupos de estudo, formacoes e escolas de desenvolvimento humano, tanto abertas ao publico quanto restritas a alunos em processos avancados. Esses espacos tornaram-se um vasto campo de observacao sobre o comportamento humano diante do conhecimento, do poder simbolico e da responsabilidade etica.`,
  escolas_misterio: `Com o amadurecimento dos grupos de estudo, surgiram as primeiras fases das Escolas de Misterio, estruturadas para aprofundamento progressivo do conhecimento. Ao longo do tempo, consolidaram-se tres escolas, organizadas em grupos distintos, cada uma com niveis claros de responsabilidade e maturidade.

Foi nesse processo que Dr. Diego enfrentou uma das realidades mais duras de sua jornada: a capacidade humana de desejar ardentemente o conhecimento, mas utiliza-lo para fins pessoais, rompendo principios fundamentais.

O conflito nao veio de opositores externos, mas de dentro. De pessoas proximas. De individuos que receberam, aprenderam e, posteriormente, usaram fragmentos da verdade para beneficio proprio, manipulacao ou poder simbolico.

O que mais o marcou nao foi a perseguicao externa de sistemas manipuladores, mas a constatacao de que a traicao mais profunda nasce quando verdades sao usadas como instrumentos de controle por aqueles que caminham ao lado.`,
  dor_proposito: `Em vez de encerrar sua obra, Dr. Diego atravessou periodos de solidao, isolamento e profunda tristeza, que se tornaram catalisadores de maturacao.

Foi nesse limiar que ele reorganizou todo o conhecimento ja transmitido, revisitou fundamentos, depurou excessos, fortaleceu principios e amadureceu a visao.

A chama que havia se acendido ainda na juventude \u2014 desde os primeiros questionamentos, por volta dos 12 anos \u2014 nao se apagou. Tornou-se mais silenciosa, mais precisa e mais profunda.`,
  caostologia: `E desse ponto que surge a Caostologia. Nao como reacao. Nao como defesa. Mas como resultado de uma maturacao profunda.

A Caostologia nasce como um ecossistema estruturado que integra filosofia pratica, consciencia humana, ciencia, arte e tecnologia sob um mesmo principio: o conhecimento deve libertar, nunca aprisionar.

Ela reconhece que o saber nao pode ser entregue sem ordem, responsabilidade e preparacao interior. Mais do que uma instituicao, a Caostologia representa a reorganizacao consciente de tudo o que foi vivido, testado e depurado ao longo de decadas.`,
  cesh: `Idealizado em 2014, o CESH materializa essa visao no campo da saude integral \u2014 foi chamado de o GRANDE MARCO.

Parte do principio de que saude nao e apenas ausencia de sintomas, mas coerencia entre mente, corpo, emocao e proposito. Integrando neurociencia, epigenetica, tecnologia e filosofia aplicada, foram desenvolvidas tecnologias como:
\u2022 Processamento Mental,
\u2022 Tecnologia de Alta Absorcao (T.A.A.),
\u2022 Genhacking,
\u2022 Camaras de Autorregeneracao.

Essas tecnologias atuam desde registros emocionais profundos ate padroes herdados da arvore genealogica, sempre com foco na autorregulacao consciente do individuo.`,
  obra_continuidade: `Atualmente, Dr. Diego organiza um novo ciclo de sua obra, integrando arte, tecnologia e conhecimento por meio de musica, visualizacoes tridimensionais, inteligencia artificial e estudos vibracionais.

Esse novo momento inclui:
\u2022 a Academia da Mente, voltada ao aprimoramento tecnico;
\u2022 a Escola de Misterio, unindo filosofia pratica e iniciacao;
\u2022 a abertura gradual de arquivos, aulas e registros ineditos.

Nao se trata de concluir um caminho, mas de aprofunda-lo com maturidade, precisao e responsabilidade.`,
  principio_orientador: 'A verdadeira cura acontece quando o ser contempla sua propria existencia e percebe que seu valor esta no proposito que atravessa o tempo, nao nas solucoes imediatas que ficam na superficie.',
  citacao_destaque: 'Se aqui estamos, estamos a pensar profundamente dentro de um breve sonho dividido entre pesadelos e desejos. A ilusao que chamamos de vida nos prende ao ter e ao possuir, afastando-nos de quem realmente somos.',
}

export default function FundadorPage() {
  const [content, setContent] = useState<FundadorContent>(defaultContent)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch('/api/fundador')
        if (res.ok) {
          const data = await res.json()
          if (data) {
            // Filtrar valores null/undefined do banco para usar os defaults
            const filteredData = Object.fromEntries(
              Object.entries(data).filter(([, v]) => v != null)
            )
            // Handle backwards compatibility: support both old and new field names
            // Use caostologia field from database
            if (filteredData.caostologia) {
              filteredData.caostologia = filteredData.caostologia
            }
            setContent({ ...defaultContent, ...filteredData })
          }
        }
      } catch (error) {
        console.error('Erro ao carregar conteudo:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchContent()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#050505' }}>
        <div className="text-[#C6A15B]">Carregando...</div>
      </div>
    )
  }

  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen relative" style={{ backgroundColor: '#050505' }}>
        {/* Floating orbs */}
        <FloatingOrb
          className="w-[300px] h-[300px] bg-[#C6A15B]/[0.04] blur-[120px] fixed top-20 -left-32"
          delay={0}
        />
        <FloatingOrb
          className="w-[250px] h-[250px] bg-[#C6A15B]/[0.03] blur-[100px] fixed bottom-40 -right-24"
          delay={4}
        />

        {/* Header */}
        <section className="py-16 sm:py-20 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Foto */}
                <div className="flex-shrink-0">
                  <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-[#C6A15B]/30 shadow-xl">
                    {content.foto_principal_url ? (
                      <Image
                        src={content.foto_principal_url}
                        alt={content.nome}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#1A1610] to-[#0D0B08] flex items-center justify-center">
                        <span className="text-5xl font-display text-[#C6A15B]/60">DA</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <div className="w-8 h-px bg-[#C6A15B]/30" />
                    <span className="text-[10px] font-sans font-medium tracking-[0.25em] uppercase text-[#C6A15B]/50">O Fundador</span>
                    <div className="w-8 h-px bg-[#C6A15B]/30" />
                  </div>
                  <h1 className="text-3xl sm:text-4xl font-display font-light text-[#F3EAD8] mb-3">
                    {content.nome}
                  </h1>
                  <p className="text-[#C6A15B]/70 italic text-lg max-w-xl">
                    {content.titulo}
                  </p>
                </div>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Citacao Destaque */}
        <section className="py-12 relative" style={{ backgroundColor: '#050505' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <div className="border border-[#C6A15B]/10 p-8 text-center" style={{ backgroundColor: '#141416' }}>
                <p className="text-[#C6A15B]/80 font-display text-lg italic">
                  &ldquo;{content.citacao_destaque || defaultContent.citacao_destaque}&rdquo;
                </p>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Introducao */}
        <section className="py-12 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              {safeSplit(content.introducao).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
              ))}
            </AnimatedContainer>
          </div>
        </section>

        {/* Origem e Formacao */}
        <section className="py-12 relative" style={{ backgroundColor: '#050505' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Origem e Formacao do Olhar" />
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  {safeSplit(content.origem_formacao).map((p, i) => (
                    <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
                  ))}
                </div>
                <div className="relative">
                  {content.foto_secundaria_url ? (
                    <div className="overflow-hidden border border-[#C6A15B]/10">
                      <Image
                        src={content.foto_secundaria_url}
                        alt="Dr. Diego de Araujo"
                        width={300}
                        height={400}
                        className="w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center border border-[#C6A15B]/10" style={{ backgroundColor: '#141416' }}>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/5 flex items-center justify-center">
                        <span className="text-[#C6A15B]/40 text-sm font-display">foto</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Processamento Mental */}
        <section className="py-12 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="O Nascimento do Processamento Mental" />
              {safeSplit(content.processamento_mental).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
              ))}
            </AnimatedContainer>
          </div>
        </section>

        {/* Producao Intelectual */}
        <section className="py-12 relative" style={{ backgroundColor: '#050505' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Producao Intelectual e Transmissao do Conhecimento" />
              <div className="border border-[#C6A15B]/10 p-6" style={{ backgroundColor: '#141416' }}>
                {safeSplit(content.producao_intelectual).map((p, i) => (
                  <p key={i} className="text-[#A7A29A] leading-relaxed mb-4 whitespace-pre-line">{p}</p>
                ))}
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Escolas de Misterio */}
        <section className="py-12 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Escolas de Misterio, Ruptura e Dor" />
              {safeSplit(content.escolas_misterio).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
              ))}

              <div className="mt-8 border border-[#C6A15B]/10 p-8 text-center" style={{ backgroundColor: '#141416' }}>
                <p className="text-[#C6A15B]/80 font-display text-lg italic">
                  &ldquo;Se existe uma dor que se assemelha a morte, e a traicao por ingratidao.&rdquo;
                </p>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Dor como Proposito */}
        <section className="py-12 relative" style={{ backgroundColor: '#050505' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Dor como Proposito e Reorganizacao do Conhecimento" />
              {safeSplit(content.dor_proposito).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
              ))}

              <div className="mt-8 border border-[#C6A15B]/10 p-6" style={{ backgroundColor: '#141416' }}>
                <p className="text-[#A7A29A] italic text-center">
                  &ldquo;Precisamos da dor, do isolamento e ate de uma pitada de falta de fe para perceber que nao estamos no fundo do poco, mas em desdobramento para uma nova realidade.&rdquo;
                </p>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Caostologia */}
        <section className="py-12 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Caostologia: Maturacao de uma Obra" />
              {safeSplit(content.caostologia).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4">{p}</p>
              ))}
            </AnimatedContainer>
          </div>
        </section>

        {/* CESH */}
        <section className="py-12 relative" style={{ backgroundColor: '#050505' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="O CESH \u2013 Centro de Excelencia da Saude Humana" />
              <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  {safeSplit(content.cesh).map((p, i) => (
                    <p key={i} className="text-[#A7A29A] leading-relaxed mb-4 whitespace-pre-line">{p}</p>
                  ))}
                </div>
                <div className="relative">
                  {content.foto_cesh_url ? (
                    <div className="overflow-hidden border border-[#C6A15B]/10">
                      <Image
                        src={content.foto_cesh_url}
                        alt="CESH"
                        width={300}
                        height={300}
                        className="w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="h-48 flex items-center justify-center border border-[#C6A15B]/10" style={{ backgroundColor: '#141416' }}>
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#C6A15B]/20 to-[#C6A15B]/5 flex items-center justify-center">
                        <span className="text-[#C6A15B]/40 text-sm font-display">CESH</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* Obra em Continuidade */}
        <section className="py-12 relative" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="w-full max-w-[900px] mx-auto px-5 sm:px-6 lg:px-8">
            <AnimatedContainer>
              <SectionTitle title="Uma Obra em Continuidade" />
              {safeSplit(content.obra_continuidade).map((p, i) => (
                <p key={i} className="text-[#A7A29A] leading-relaxed mb-4 whitespace-pre-line">{p}</p>
              ))}
            </AnimatedContainer>
          </div>
        </section>

        {/* Principio Orientador */}
        <section className="py-16 relative" style={{ backgroundColor: '#050505' }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0D] via-[#050505] to-[#0B0B0D]" />
          <div className="w-full max-w-[700px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            <AnimatedContainer>
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 mb-6">
                  <div className="w-2 h-2 rounded-full bg-[#C6A15B]/30" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/20" />
                  <div className="w-2 h-2 rounded-full bg-[#C6A15B]/30" />
                </div>
                <h3 className="text-[#C6A15B] font-display text-xl mb-6">Principio Orientador</h3>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-6" />
                <p className="text-[#F3EAD8] text-xl italic leading-relaxed">
                  &ldquo;{content.principio_orientador || defaultContent.principio_orientador}&rdquo;
                </p>
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mt-6 mb-4" />
                <p className="text-[#C6A15B]/70 font-display">&mdash; {content.nome}</p>
              </div>
            </AnimatedContainer>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-4 mb-8">
      <div className="w-10 h-px bg-[#C6A15B]/30" />
      <h2 className="text-2xl sm:text-3xl font-display font-light text-[#F3EAD8]">{title}</h2>
    </div>
  )
}
