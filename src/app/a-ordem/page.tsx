'use client'

import Link from 'next/link'
import {
  PageTransition,
  AnimatedContainer,
} from '@/components/animations'
import { ParticleField, SacredGeometry, FloatingOrb, AnimatedRing, SpiralVortex, NoiseOverlay } from '@/components/effects'

/* ────────────────────────────────────────────────────────────
   DATA
   ──────────────────────────────────────────────────────────── */

const quemSomosCards = [
  {
    title: 'O Segredo',
    text: 'Existe um conhecimento que foi deliberadamente retirado do alcance público. Não por acaso — por estratégia. As escolas de mistério da antiguidade sabiam que certas verdades, nas mãos erradas, seriam distorcidas. E foram. Religiões transformaram a busca interior em obediência exterior. Sistemas políticos transformaram a autonomia em dependência. A mídia transformou a atenção em produto. O segredo não é que a verdade foi perdida. É que ela foi escondida — e depois substituída por versões controladas. A Caostologia existe para devolver esse acesso. Não como dogma. Como ferramenta.',
  },
  {
    title: 'O Esquecimento',
    text: 'A humanidade esqueceu o que sabia. Esqueceu que já teve métodos para ler os ciclos internos. Esqueceu que a dor tem mecânica, que o medo tem estrutura, que o colapso tem função. Esse esquecimento não é natural. Ele foi induzido — por séculos de perseguição ao pensamento livre, pela queima de bibliotecas, pelo assassinato de pensadores, pela substituição do saber direto por intermediários religiosos e institucionais. O resultado? Bilhões de pessoas vivendo no escuro — não porque a luz não exista, mas porque foram ensinadas a ter medo dela.',
  },
  {
    title: 'O Sistema',
    text: 'A Caostologia não é uma ideologia. É um sistema. Um sistema de leitura, interpretação e organização do caos. Ela opera com princípios — não com crenças. Com método — não com fé cega. Com estrutura — não com improviso emocional. Ela foi construída para quem está cansado de explicações que não explicam. Para quem sente que há algo faltando — não no mundo, mas na forma como foi ensinado a enxergá-lo. A Caostologia é o mapa que te ensinaram a não procurar.',
  },
]

const grandeTeoriaBlocos = [
  {
    num: '01',
    title: 'O erro fundamental',
    text: 'A maior parte da humanidade foi ensinada a tratar o Caos como maldição. Algo a ser evitado, temido, combatido. Religiões construíram impérios inteiros sobre essa premissa: "o caos é castigo divino", "o sofrimento é prova", "a desordem é pecado". Mas essa é a maior mentira já contada. O Caos não é um erro. É o motor da existência. Tudo o que existe — de galáxias a células, de ideias a civilizações — nasce do Caos. Sem ruptura, não há criação. Sem colapso, não há transformação. A Caostologia começa aqui: na recusa de aceitar que o caos é inimigo.',
  },
  {
    num: '02',
    title: 'A mecânica do medo',
    text: 'Por que as religiões prosperam? Por que sistemas de controle funcionam tão bem? Porque encontraram o ponto mais vulnerável do ser humano: o medo do Caos. Se você convence alguém de que o sofrimento é punição, essa pessoa fará qualquer coisa para evitá-lo — inclusive entregar sua mente. Se você convence alguém de que a desordem é sinal de falha pessoal, ela pagará qualquer preço por uma falsa sensação de controle. É assim que funcionam igrejas, seitas, indústrias farmacêuticas, redes sociais e governos: vendendo ordem artificial para quem tem medo do caos natural. A Caostologia desmonta essa engrenagem. Não oferecendo outra crença — mas ensinando a mecânica por trás do medo.',
  },
  {
    num: '03',
    title: 'O padrão universal',
    text: 'Observe com atenção e verá: o Caos não é aleatório. Ele segue padrões. Os mesmos padrões se repetem em todas as escalas da existência. O Big Bang: o universo nasce de uma explosão caótica — e dela emerge toda a ordem cósmica. A mitose celular: uma célula se rompe para se multiplicar — destruição como mecanismo de vida. O parto: dor, ruptura, sangue — e do caos nasce uma nova existência. As estações: morte no inverno, renascimento na primavera — o ciclo eterno. As crises pessoais: colapso emocional, perda de identidade — e depois, reconstrução. A queda de civilizações: impérios desmoronam para que novas formas surjam. O Caos é a linguagem do universo. Ele não destrói — ele recicla, reorganiza, reinventa. Quem aprende a ler essa linguagem deixa de ser vítima e passa a ser operador.',
  },
  {
    num: '04',
    title: 'O retorno do saber',
    text: 'Tudo o que a Caostologia ensina não é novo. É antigo. É um retorno. Os egípcios já sabiam. Os hermetistas já praticavam. Os alquimistas já operavam. O que a Caostologia faz é resgatar esse saber, limpar as distorções acumuladas por séculos de perseguição e censura, e reorganizá-lo com a linguagem e o rigor do presente. Não se trata de nostalgia ou misticismo. Trata-se de lembrar o que foi deliberadamente apagado — e aplicar com método o que sempre funcionou.',
  },
  {
    num: '05',
    title: 'Vida e morte: o espiral',
    text: 'A vida não é linear. É espiral. Você não "avança" em linha reta — você circula, revisita, aprofunda. Cada crise é um retorno a um ponto anterior — mas num nível mais profundo. Cada dor é uma repetição de um padrão não resolvido — mas com uma chance nova de resolução. A morte — simbólica ou literal — não é o fim. É a curva do espiral. É o ponto onde a velha forma se dissolve para que uma nova possa emergir. A Caostologia ensina a reconhecer onde você está no espiral. A identificar os padrões que se repetem. E a usar cada ciclo de caos como trampolim — não como sepultura.',
  },
]

const timelineItems = [
  {
    era: 'Egito',
    title: 'Quando a mente não era serva',
    text: 'No Egito antigo, o conhecimento da mente, dos ciclos e das forças invisíveis não era superstição — era ciência. Os sacerdotes egípcios desenvolveram sistemas completos de leitura da realidade: astrologia como mapeamento de ciclos, alquimia como transformação interna, geometria sagrada como linguagem do universo. Eles não "acreditavam" — eles operavam. Não rezavam para que as coisas mudassem — aplicavam princípios para transformá-las. A mente não era vista como escrava do destino, mas como instrumento de criação. O Caos era compreendido como a matéria-prima de toda manifestação — não como castigo. Esse conhecimento não era para todos. Era protegido. Transmitido apenas a quem demonstrava maturidade, disciplina e compromisso. Não por elitismo — por responsabilidade. Porque uma verdade mal compreendida é mais perigosa do que a ignorância.',
  },
  {
    era: 'O Esquecimento',
    title: 'Quando lembrar é perigoso',
    text: 'O que aconteceu com esse saber? Foi destruído? Não. Foi enterrado. Com a ascensão de religiões dogmáticas, o conhecimento direto — aquele que não precisa de intermediário — tornou-se uma ameaça. Se o indivíduo pode acessar a verdade sozinho, para que serve a igreja? Se a mente pode ser treinada sem um guru, para que serve o culto? Se o caos pode ser lido e organizado sem medo, para que serve o controle? A resposta foi simples e brutal: perseguir, queimar, apagar. Bibliotecas inteiras foram destruídas. Pensadores foram executados. Práticas foram demonizadas. E o povo foi ensinado a ter medo do próprio poder.',
  },
  {
    era: 'Perseguição',
    title: 'O padrão que atravessa milênios',
    text: 'A perseguição ao conhecimento livre não foi um evento isolado. É um padrão que se repete ao longo de toda a história humana.',
    bullets: [
      'Biblioteca de Alexandria: incendiada múltiplas vezes — séculos de conhecimento perdido.',
      'Hipátia de Alexandria: filósofa, matemática e astrônoma — assassinada por uma multidão cristã em 415 d.C.',
      'Inquisição: séculos de perseguição sistemática a qualquer forma de pensamento que desafiasse o dogma.',
      'Giordano Bruno: queimado vivo em 1600 por defender que o universo era infinito e que existiam outros mundos.',
      'Galileu Galilei: forçado a negar o que seus próprios olhos confirmavam — que a Terra não era o centro do universo.',
      'Templários: ordem inteira destruída por ameaçar o monopólio da verdade.',
      'Cátaros: exterminados na Cruzada Albigense por praticarem um cristianismo sem intermediários.',
      'Bruxas: milhares de mulheres queimadas por manterem vivas práticas de cura e conhecimento natural.',
    ],
    closing: 'O padrão é claro: sempre que alguém ou algum grupo se aproxima demais da verdade operável, o sistema reage. Não com argumentos — com violência.',
  },
  {
    era: 'Sobrevivência',
    title: 'O segredo não morreu',
    text: 'Apesar de tudo, o conhecimento sobreviveu. Não em livros públicos — em linhagens secretas. Os alquimistas codificaram seus princípios em linguagem simbólica para escapar da fogueira. Giordano Bruno sabia que morreria — mas falou assim mesmo, porque sabia que a verdade sobrevive ao corpo. Galileu recuou publicamente — mas seus escritos continuaram circulando. As escolas de mistério se tornaram sociedades secretas — não por vaidade, mas por sobrevivência. Maçonaria, Rosacrucianismo, Hermetismo, Gnosticismo — todas carregam fragmentos do saber original, preservados sob camadas de simbologia e ritual.',
  },
  {
    era: 'Refúgio',
    title: 'Escolas de Mistério: o refúgio da lucidez',
    text: 'As escolas de mistério nunca foram sobre misticismo vazio. Eram centros de treinamento da mente. Sistemas práticos de autoconhecimento, leitura de ciclos e transformação interna. Dos Mistérios de Elêusis na Grécia antiga aos templos egípcios de Karnak, das escolas pitagóricas às ordens herméticas medievais — o objetivo sempre foi o mesmo: ensinar o ser humano a operar a realidade, não apenas sobreviver a ela. A Caostologia é herdeira direta dessa tradição. Não como imitação — como continuação. Atualizada, sistematizada, aplicável.',
  },
  {
    era: 'Presente',
    title: 'Tecnologia sem memória',
    text: 'Vivemos na era com mais acesso à informação da história — e, paradoxalmente, na era com menos sabedoria. Temos inteligência artificial, mas não temos inteligência emocional. Temos redes sociais, mas não temos conexão real. Temos mais dados do que qualquer civilização anterior, mas menos capacidade de interpretar o que realmente importa. A tecnologia avançou. A mente humana, não. E enquanto a mente não for treinada, toda tecnologia será usada para controlar — não para libertar. O resultado é uma humanidade anestesiada: consumindo conteúdo sem digerir, reagindo sem compreender, vivendo sem direção. O Caos interno cresce — e ninguém ensina como lê-lo.',
  },
]

/* ────────────────────────────────────────────────────────────
   COMPONENT
   ──────────────────────────────────────────────────────────── */

export default function AOrdemPage() {
  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen" style={{ backgroundColor: '#050505' }}>

        {/* ══════════════════════════════════════════════════════════
            SECTION 1 — HERO
            ══════════════════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
          {/* Backgrounds */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#0B0B0D] to-[#050505]" />
            <FloatingOrb className="w-[600px] h-[600px] bg-[#C6A15B]/[0.03] blur-[150px] top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />
            <FloatingOrb className="w-[400px] h-[400px] bg-[#C6A15B]/[0.02] blur-[120px] bottom-1/4 left-1/4" delay={4} />
            <FloatingOrb className="w-[300px] h-[300px] bg-[#8A6A2F]/[0.03] blur-[100px] top-1/3 right-1/4" delay={8} />
          </div>

          {/* Particle Field */}
          <div className="absolute inset-0">
            <ParticleField particleCount={30} speed={0.2} maxSize={2} connectDistance={100} />
          </div>

          {/* Animated rings */}
          <AnimatedRing size={500} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-40" duration={30} />
          <AnimatedRing size={350} className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-30" duration={45} />

          {/* Grid overlay */}
          <div
            className="absolute inset-0 opacity-[0.02]"
            style={{
              backgroundImage: `linear-gradient(rgba(198,161,91,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(198,161,91,0.4) 1px, transparent 1px)`,
              backgroundSize: '80px 80px',
            }}
          />

          {/* Content */}
          <div className="relative z-10 text-center px-5 max-w-5xl mx-auto">
            <AnimatedContainer delay={0.2} direction="none">
              <div className="inline-flex items-center gap-3 mb-10">
                <div className="w-12 h-px bg-gradient-to-r from-transparent to-[#C6A15B]/40" />
                <span className="text-[10px] font-sans font-medium tracking-[0.3em] uppercase text-[#C6A15B]/60">
                  A Ordem
                </span>
                <div className="w-12 h-px bg-gradient-to-l from-transparent to-[#C6A15B]/40" />
              </div>
            </AnimatedContainer>

            <AnimatedContainer delay={0.5} direction="up">
              <h1 className="font-display font-light text-[#F3EAD8] text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight mb-10">
                Quem entende a origem, deixa de ser refém do destino.
              </h1>
            </AnimatedContainer>

            <AnimatedContainer delay={0.7} direction="up">
              <p className="text-lg sm:text-xl text-[#C6A15B] max-w-3xl mx-auto mb-14 leading-relaxed font-light">
                A Caostologia é uma ordem filosófica e iniciática contemporânea.
              </p>
            </AnimatedContainer>

            <AnimatedContainer delay={0.9} direction="up">
              <Link
                href="/filiacao"
                className="group relative inline-flex items-center gap-4 px-10 py-4 border border-[#C6A15B] text-[#C6A15B] text-xs font-sans font-medium tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_40px_rgba(198,161,91,0.15)]"
              >
                <span className="relative z-10">Iniciar Jornada</span>
                <div className="absolute inset-0 bg-[#C6A15B]/0 group-hover:bg-[#C6A15B]/10 transition-all duration-500" />
              </Link>
            </AnimatedContainer>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
            <span className="text-[9px] font-sans tracking-[0.3em] uppercase text-[#C6A15B]/30">Explore</span>
            <div className="w-px h-12 bg-gradient-to-b from-[#C6A15B]/30 to-transparent animate-pulse" />
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 2 — QUEM SOMOS
            ══════════════════════════════════════════════════════════ */}
        <section className="py-28 sm:py-40 relative overflow-hidden" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          {/* Background effects */}
          <SpiralVortex className="top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-30" size={600} />
          <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.02] blur-[140px] top-1/3 right-0" delay={2} />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-20">
              <AnimatedContainer delay={0} direction="up">
                <span className="text-[10px] font-sans font-medium tracking-[0.25em] uppercase text-[#C6A15B]/50 block mb-6">
                  Quem Somos
                </span>
                <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
                  A verdade que atravessa tudo
                </h2>
              </AnimatedContainer>
              <AnimatedContainer delay={0.15} direction="up">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-8" />
              </AnimatedContainer>
              <AnimatedContainer delay={0.25} direction="up">
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed mb-6">
                  Existe uma verdade que atravessa tudo o que nasce, cresce, colapsa e renasce: a realidade não emerge da ordem — ela emerge do caos. Toda criação começa com uma ruptura. Todo nascimento é precedido por uma destruição. Todo avanço exige um colapso anterior. Isso não é poesia. É mecânica. E quem entende essa mecânica, deixa de ser refém — e passa a ser operador.
                </p>
                <p className="text-base sm:text-lg text-[#A7A29A]/80 leading-relaxed mb-6">
                  A Caostologia nasce dessa compreensão. Não é religião. Não é autoajuda. Não é filosofia de vitrine. É um sistema de leitura, organização e aplicação do caos — interno e externo — como ferramenta de transformação real.
                </p>
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed">
                  Aqui, o que era oculto se torna método. O que era temido se torna instrumento. O que era caótico se torna caminho.
                </p>
              </AnimatedContainer>
            </div>

            {/* Transformation list */}
            <AnimatedContainer delay={0.35} direction="up">
              <div className="max-w-2xl mx-auto mb-20">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { from: 'Escolas de mistério', to: 'método' },
                    { from: 'Alquimia', to: 'ciência aplicada' },
                    { from: 'Magia', to: 'engenharia de percepção' },
                    { from: 'Invisível', to: 'disciplina do olhar' },
                  ].map((item) => (
                    <div key={item.from} className="flex items-center gap-3 p-4 border border-[#C6A15B]/8" style={{ backgroundColor: '#141416' }}>
                      <span className="text-sm text-[#A7A29A]/60">{item.from}</span>
                      <svg className="w-4 h-4 text-[#C6A15B]/40 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                      <span className="text-sm text-[#C6A15B] font-medium">{item.to}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedContainer>

            {/* 3 Cards */}
            <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
              {quemSomosCards.map((item, index) => (
                <AnimatedContainer key={item.title} delay={0.1 * index} direction="up">
                  <div className="relative p-8 sm:p-10 border border-[#C6A15B]/8 group hover:border-[#C6A15B]/25 transition-all duration-700 h-full" style={{ backgroundColor: '#141416' }}>
                    {/* Top glow on hover */}
                    <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/0 group-hover:via-[#C6A15B]/40 to-transparent transition-all duration-700" />

                    <div className="mb-4">
                      <span className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-[#C6A15B]/40">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[#F3EAD8] mb-3 font-light group-hover:text-[#C6A15B] transition-colors duration-500">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A7A29A]/80 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </AnimatedContainer>
              ))}
            </div>

            {/* Closing quote */}
            <AnimatedContainer delay={0.4} direction="up">
              <div className="max-w-3xl mx-auto p-10 border border-[#C6A15B]/15 text-center" style={{ backgroundColor: '#141416' }}>
                <p className="font-display text-lg sm:text-xl text-[#F3EAD8] font-light leading-relaxed italic">
                  &ldquo;O mundo chama caos de problema. Nós chamamos caos de matéria-prima.&rdquo;
                </p>
              </div>
            </AnimatedContainer>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 3 — A GRANDE TEORIA
            ══════════════════════════════════════════════════════════ */}
        <section className="py-28 sm:py-40 relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          {/* Background */}
          <FloatingOrb className="w-[400px] h-[400px] bg-[#C6A15B]/[0.02] blur-[120px] top-1/4 right-0" delay={5} />
          <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.015] blur-[140px] bottom-1/3 left-0" delay={8} />
          <div className="absolute inset-0">
            <ParticleField particleCount={20} speed={0.1} maxSize={1} showConnections={false} />
          </div>

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-20">
              <AnimatedContainer delay={0} direction="up">
                <span className="text-[10px] font-sans font-medium tracking-[0.25em] uppercase text-[#C6A15B]/50 block mb-6">
                  A Grande Teoria
                </span>
                <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
                  O Caos como motor da existência
                </h2>
              </AnimatedContainer>
              <AnimatedContainer delay={0.15} direction="up">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-8" />
              </AnimatedContainer>
              <AnimatedContainer delay={0.2} direction="up">
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed">
                  O Caos não é um defeito do mundo. É o mecanismo fundamental de criação, destruição e renovação que sustenta toda a existência. Entendê-lo não é opcional — é a diferença entre viver com lucidez e viver no escuro.
                </p>
              </AnimatedContainer>
            </div>

            {/* 5 Numbered blocks */}
            <div className="max-w-3xl mx-auto space-y-12">
              {grandeTeoriaBlocos.map((bloco, index) => (
                <AnimatedContainer key={bloco.num} delay={index * 0.1} direction="up">
                  <div className="relative pl-8 sm:pl-12 border-l border-[#C6A15B]/15">
                    <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 flex items-center justify-center border border-[#C6A15B]/30 bg-[#0B0B0D]">
                      <span className="text-[10px] font-sans font-medium text-[#C6A15B]/60 tracking-wider">
                        {bloco.num}
                      </span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl text-[#F3EAD8] mb-4 font-light">
                      {bloco.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#A7A29A]/80 leading-relaxed">
                      {bloco.text}
                    </p>
                  </div>
                </AnimatedContainer>
              ))}
            </div>

            {/* Chaos patterns highlight */}
            <AnimatedContainer delay={0.6} direction="up">
              <div className="max-w-3xl mx-auto mt-16 p-8 sm:p-10 border border-[#C6A15B]/10" style={{ backgroundColor: '#0B0B0D' }}>
                <h4 className="font-display text-lg text-[#C6A15B] mb-6 font-light">Os padrões do Caos se repetem em toda parte:</h4>
                <div className="space-y-3">
                  {[
                    'Big Bang → explosão caótica → ordem cósmica',
                    'Mitose → ruptura celular → multiplicação da vida',
                    'Parto → dor e ruptura → nova existência',
                    'Estações → morte no inverno → renascimento na primavera',
                    'Crises pessoais → colapso → reconstrução',
                    'Queda de civilizações → destruição → novas formas',
                  ].map((pattern) => (
                    <div key={pattern} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/40 mt-2 flex-shrink-0" />
                      <p className="text-sm text-[#A7A29A]/70 leading-relaxed">{pattern}</p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedContainer>

            {/* Conclusion */}
            <div className="max-w-3xl mx-auto mt-16">
              <AnimatedContainer delay={0.7} direction="up">
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed mb-8">
                  A Caostologia existe para ensinar uma coisa: como organizar o Caos dentro de si. Não eliminá-lo — porque isso é impossível e indesejável. Mas lê-lo, compreendê-lo e usá-lo. Transformar a dor em dado. O colapso em trampolim. A crise em combustível. O medo em mapa.
                </p>
              </AnimatedContainer>

              <AnimatedContainer delay={0.8} direction="up">
                <div className="p-10 border border-[#C6A15B]/15 text-center" style={{ backgroundColor: '#141416' }}>
                  <p className="font-display text-lg sm:text-xl text-[#F3EAD8] font-light leading-relaxed italic">
                    &ldquo;Quem não aprende a operar o Caos será eternamente operado por ele.&rdquo;
                  </p>
                </div>
              </AnimatedContainer>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 4 — O LEGADO
            ══════════════════════════════════════════════════════════ */}
        <section className="py-28 sm:py-40 relative overflow-hidden" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          {/* Background effects */}
          <FloatingOrb className="w-[600px] h-[600px] bg-[#C6A15B]/[0.025] blur-[160px] top-0 left-1/2 -translate-x-1/2" delay={0} />
          <FloatingOrb className="w-[400px] h-[400px] bg-[#C6A15B]/[0.02] blur-[120px] bottom-1/4 right-0" delay={6} />
          <div className="absolute top-1/4 right-0 opacity-15">
            <SacredGeometry size={400} />
          </div>

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-20">
              <AnimatedContainer delay={0} direction="up">
                <span className="text-[10px] font-sans font-medium tracking-[0.25em] uppercase text-[#C6A15B]/50 block mb-6">
                  O Legado
                </span>
                <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
                  A linhagem que nos precede
                </h2>
              </AnimatedContainer>
              <AnimatedContainer delay={0.15} direction="up">
                <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-8" />
              </AnimatedContainer>
              <AnimatedContainer delay={0.2} direction="up">
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed">
                  A história humana não é uma linha de progresso. É um campo de disputa. De um lado, os que buscam compreender. Do outro, os que lucram com a ignorância. Essa guerra não é nova. É milenar. E entendê-la é essencial para entender por que o mundo funciona como funciona — e por que a Caostologia existe.
                </p>
              </AnimatedContainer>
            </div>

            {/* Timeline */}
            <div className="max-w-3xl mx-auto relative">
              {/* Vertical connecting line */}
              <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#C6A15B]/30 via-[#C6A15B]/10 to-[#C6A15B]/30" />

              <div className="space-y-12">
                {timelineItems.map((item, index) => (
                  <AnimatedContainer key={item.era} delay={index * 0.1} direction="up">
                    <div className="relative flex items-start gap-6 sm:gap-8 pl-2 group">
                      {/* Node */}
                      <div className="relative flex-shrink-0 w-6 h-6 flex items-center justify-center border border-[#C6A15B]/30 bg-[#0B0B0D] group-hover:border-[#C6A15B]/60 transition-all duration-500 mt-1">
                        <div className="w-1.5 h-1.5 bg-[#C6A15B]/40 group-hover:bg-[#C6A15B]/80 transition-all duration-500" />
                      </div>

                      {/* Content */}
                      <div className="flex-1 pb-2">
                        <span className="text-[10px] font-sans font-medium tracking-[0.2em] uppercase text-[#C6A15B]/50 block mb-2">
                          {item.era}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl text-[#F3EAD8] mb-3 font-light group-hover:text-[#C6A15B] transition-colors duration-500">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#A7A29A]/80 leading-relaxed">
                          {item.text}
                        </p>
                        {item.bullets && (
                          <div className="mt-4 space-y-2">
                            {item.bullets.map((bullet, bIndex) => (
                              <div key={bIndex} className="flex items-start gap-3">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/30 mt-2 flex-shrink-0" />
                                <p className="text-sm text-[#A7A29A]/70 leading-relaxed">{bullet}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        {item.closing && (
                          <p className="text-sm text-[#A7A29A]/80 leading-relaxed mt-4 italic">
                            {item.closing}
                          </p>
                        )}
                      </div>
                    </div>
                  </AnimatedContainer>
                ))}
              </div>
            </div>

            {/* Caostologia: o retorno do fio oculto */}
            <div className="max-w-3xl mx-auto mt-20">
              <AnimatedContainer delay={0.7} direction="up">
                <div className="p-8 sm:p-10 border border-[#C6A15B]/15" style={{ backgroundColor: '#141416' }}>
                  <h3 className="font-display text-xl sm:text-2xl text-[#C6A15B] mb-6 font-light">
                    Caostologia: o retorno do fio oculto
                  </h3>
                  <div className="space-y-4">
                    <p className="text-sm sm:text-base text-[#A7A29A]/80 leading-relaxed">
                      A Caostologia não surgiu do nada. Ela é o resultado de um fio que nunca se rompeu — apenas ficou invisível.
                    </p>
                    <p className="text-sm sm:text-base text-[#A7A29A]/80 leading-relaxed">
                      Ela reúne o que foi fragmentado. Reorganiza o que foi disperso. Atualiza o que foi preservado em silêncio por milênios.
                    </p>
                    <p className="text-sm sm:text-base text-[#A7A29A]/80 leading-relaxed">
                      Os Filhos do Fogo — como chamamos os que vieram antes — não deixaram templos intactos. Deixaram algo mais resistente: princípios. Padrões. Verdades operáveis que sobrevivem a qualquer fogueira, a qualquer censura, a qualquer império.
                    </p>
                    <p className="text-sm sm:text-base text-[#A7A29A] leading-relaxed">
                      A Caostologia é a continuação desse trabalho. Não como museu. Como laboratório. Não como homenagem ao passado. Como ferramenta para o presente.
                    </p>
                  </div>
                </div>
              </AnimatedContainer>
            </div>

            {/* A guerra sempre foi pela mente */}
            <div className="max-w-3xl mx-auto mt-16">
              <AnimatedContainer delay={0.8} direction="up">
                <h3 className="font-display text-xl sm:text-2xl text-[#F3EAD8] mb-6 font-light text-center">
                  A guerra sempre foi pela mente
                </h3>
                <p className="text-base sm:text-lg text-[#A7A29A] leading-relaxed mb-8 text-center">
                  Se há algo que a história ensina, é isto: quem controla a narrativa, controla o povo. E a narrativa foi controlada por milênios — não para proteger, mas para dominar.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    'O Egito foi o símbolo de uma era onde a mente era treinada, não domesticada.',
                    'As escolas de mistério foram os últimos bastiões do conhecimento direto.',
                    'A perseguição foi a resposta do poder àquilo que não podia controlar.',
                    'As sociedades secretas foram o refúgio — imperfeito, mas necessário.',
                    'A tecnologia moderna é a nova arena — onde o mesmo jogo continua, com novas máscaras.',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/40 mt-2 flex-shrink-0" />
                      <p className="text-sm sm:text-base text-[#A7A29A]/80 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </AnimatedContainer>

              <AnimatedContainer delay={0.9} direction="up">
                <div className="p-10 border border-[#C6A15B]/15 text-center" style={{ backgroundColor: '#141416' }}>
                  <p className="font-display text-lg sm:text-xl text-[#F3EAD8] font-light leading-relaxed italic">
                    &ldquo;A Caostologia não é uma novidade. É uma lembrança. Uma reorganização do que sempre esteve ali — esperando que alguém tivesse coragem de olhar.&rdquo;
                  </p>
                </div>
              </AnimatedContainer>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════
            SECTION 5 — CTA FINAL
            ══════════════════════════════════════════════════════════ */}
        <section className="py-32 sm:py-44 relative overflow-hidden" style={{ backgroundColor: '#050505' }}>
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

          {/* Background effects */}
          <FloatingOrb className="w-[700px] h-[700px] bg-[#C6A15B]/[0.03] blur-[180px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10">
            <SacredGeometry size={600} />
          </div>

          <div className="w-full max-w-[800px] mx-auto px-5 sm:px-6 relative z-10 text-center">
            <AnimatedContainer delay={0} direction="up">
              <h2 className="font-display font-light text-[#F3EAD8] text-3xl sm:text-4xl md:text-5xl leading-tight mb-6">
                Você não está quebrado. Você está sem mapa.
              </h2>
            </AnimatedContainer>

            <AnimatedContainer delay={0.2} direction="up">
              <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-8" />
              <p className="text-base sm:text-lg text-[#A7A29A]/70 leading-relaxed mb-12 max-w-xl mx-auto">
                O caos que te devora não é punição. É matéria-prima.
              </p>
            </AnimatedContainer>

            <AnimatedContainer delay={0.4} direction="up">
              <Link
                href="/filiacao"
                className="group relative inline-flex items-center gap-4 px-12 py-5 border border-[#C6A15B] text-[#C6A15B] text-xs font-sans font-medium tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:shadow-[0_0_60px_rgba(198,161,91,0.2)]"
              >
                <span className="relative z-10">Solicitar Acesso Iniciático</span>
                <svg className="w-4 h-4 relative z-10 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="absolute inset-0 bg-[#C6A15B]/0 group-hover:bg-[#C6A15B]/10 transition-all duration-500" />
              </Link>
            </AnimatedContainer>
          </div>
        </section>

      </div>
    </PageTransition>
  )
}
