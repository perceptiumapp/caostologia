'use client'

import { useState } from 'react'
import { Container } from '@/components'
import ImageUploadCard from './ImageUploadCard'

// Definição de todas as imagens do site
const IMAGE_SECTIONS = [
  {
    id: 'home',
    title: 'Página Inicial',
    icon: '◈',
    description: 'Imagens da página principal do site',
    images: [
      {
        id: 'hero-background',
        name: 'Hero Background',
        path: '/images/home/hero-background.jpg',
        width: 1920,
        height: 1080,
        description: 'Imagem de fundo principal com pirâmides egípcias',
        prompt: 'Abstract void fracturing into geometric golden light forms, deep black cosmic background with golden energy particles, chaos transmuting into structured order',
      },
      {
        id: 'quem-somos',
        name: 'Quem Somos',
        path: '/images/home/quem-somos.jpg',
        width: 800,
        height: 800,
        description: 'Símbolo hermético com geometria sagrada',
        prompt: 'Sacred geometry emerging from primordial void, golden Metatrons cube dissolving into luminous particles on black background',
      },
      {
        id: 'grande-visao',
        name: 'Grande Visão',
        path: '/images/home/grande-visao.jpg',
        width: 1200,
        height: 675,
        description: 'Olho cósmico místico',
        prompt: 'Cosmic eye formed from fractal chaos patterns, deep black void with golden amber luminescence, seeing through dimensions',
      },
      {
        id: 'camara-fundamentos',
        name: 'Câmara dos Fundamentos',
        path: '/images/home/camara-fundamentos.jpg',
        width: 600,
        height: 600,
        description: 'Portal de entrada para o conhecimento',
        prompt: 'Dark geometric corridor leading to golden light, minimal sacred architecture, void aesthetics',
      },
      {
        id: 'camara-sabedoria',
        name: 'Câmara de Sabedoria',
        path: '/images/home/camara-sabedoria.jpg',
        width: 600,
        height: 600,
        description: 'Biblioteca do conhecimento oculto',
        prompt: 'Ancient library of dark knowledge, golden scrolls floating in void, amber light on black shelves',
      },
      {
        id: 'camara-magister',
        name: 'Câmara Magister',
        path: '/images/home/camara-magister.jpg',
        width: 600,
        height: 600,
        description: 'Laboratório de transmutação interior',
        prompt: 'Alchemical void laboratory, golden energy transmutation, dark matter experiments with amber light',
      },
      {
        id: 'camara-ipissimus',
        name: 'Câmara Ipissimus',
        path: '/images/home/camara-ipissimus.jpg',
        width: 600,
        height: 600,
        description: 'Santuário do caos organizado',
        prompt: 'Inner sanctum of organized chaos, golden altar floating in void, cosmic energy convergence point',
      },
    ],
  },
  {
    id: 'landing',
    title: 'Landing Page',
    icon: '🚀',
    description: 'Imagens da landing page — O Chamado (ochamado.caostologia.com.br)',
    images: [
      {
        id: 'landing-hero',
        name: 'Hero — Fundo Cósmico',
        path: '/images/landing/hero.jpg',
        width: 1920,
        height: 1080,
        description: 'Nebulosa escura como fundo principal da hero section',
        prompt: 'Dark cosmic nebula with subtle golden amber light wisps on pure black background, deep space atmosphere, cinematic wide angle',
      },
      {
        id: 'landing-identidade',
        name: 'Identificação — Pessoa Contemplativa',
        path: '/images/landing/identidade.jpg',
        width: 800,
        height: 1000,
        description: 'Pessoa em sombras para a seção de identificação',
        prompt: 'Contemplative person in dramatic shadows, half-lit face with warm amber undertones on dark background, emotional portrait, cinematic lighting',
      },
      {
        id: 'landing-teoria',
        name: 'Método — Terra Digital',
        path: '/images/landing/teoria.jpg',
        width: 1920,
        height: 1080,
        description: 'Terra digital cósmica para a seção do método',
        prompt: 'Cosmic digital earth viewed from space with golden connection lines, dark space background, technology meets ancient wisdom',
      },
      {
        id: 'landing-diferenciacao',
        name: 'Diferenciação — Geométrico Abstrato',
        path: '/images/landing/diferenciacao.jpg',
        width: 1920,
        height: 1080,
        description: 'Background geométrico escuro para seção de diferenciação',
        prompt: 'Abstract geometric dark background with subtle golden lines forming sacred geometry patterns, minimal dark atmosphere',
      },
      {
        id: 'landing-esferium',
        name: 'Esferium — Portal Cósmico',
        path: '/images/landing/esferium.jpg',
        width: 1920,
        height: 1080,
        description: 'Nebulosa portal para a seção do Esferium',
        prompt: 'Cosmic nebula gateway portal in deep space, swirling golden amber gases against black void, mystical entrance',
      },
      {
        id: 'landing-fit',
        name: 'Perfil — Montanhas Dramáticas',
        path: '/images/landing/fit.jpg',
        width: 1920,
        height: 1080,
        description: 'Montanhas dramáticas com nuvens para seção de perfil',
        prompt: 'Dramatic mountain peaks piercing through clouds, golden hour light on dark stormy sky, epic landscape, power and elevation',
      },
      {
        id: 'landing-jornada',
        name: 'Jornada — Céu Estrelado',
        path: '/images/landing/jornada.jpg',
        width: 1920,
        height: 1080,
        description: 'Céu noturno estrelado para a seção da jornada',
        prompt: 'Starry night sky with milky way, warm golden tones in cosmic dust, deep space contemplation, photographic quality',
      },
      {
        id: 'landing-filhos-fogo',
        name: 'Filhos do Fogo — Paisagem Épica',
        path: '/images/landing/filhos-fogo.jpg',
        width: 1920,
        height: 1080,
        description: 'Paisagem montanhosa dramática para seção Filhos do Fogo',
        prompt: 'Dramatic mountain landscape at golden hour with fire-like clouds, epic vista, volcanic energy atmosphere, warm amber tones on dark earth',
      },
      {
        id: 'landing-cta-final',
        name: 'CTA Final — Nebulosa Portal',
        path: '/images/landing/cta-final.jpg',
        width: 1920,
        height: 1080,
        description: 'Nebulosa cósmica para a seção do CTA final',
        prompt: 'Cosmic nebula doorway with golden light streaming from center, dark space, invitation to enter, celestial gateway, cinematic',
      },
    ],
  },
  {
    id: 'valores',
    title: 'Valores',
    icon: '✦',
    description: 'Ícones representando os valores da Ordem',
    images: [
      {
        id: 'valor-autenticidade',
        name: 'Autenticidade',
        path: '/images/home/valor-autenticidade.jpg',
        width: 400,
        height: 400,
        description: 'Fio de luz cortando o ruído',
        prompt: 'Single golden strand of light cutting through visual noise and distortion, pure signal in chaos, dark background',
      },
      {
        id: 'valor-integridade',
        name: 'Integridade',
        path: '/images/home/valor-integridade.jpg',
        width: 400,
        height: 400,
        description: 'Estrutura cristalina mantendo forma',
        prompt: 'Geometric crystal structure holding perfect form against entropy waves, golden wireframe on void',
      },
      {
        id: 'valor-comprometimento',
        name: 'Comprometimento',
        path: '/images/home/valor-comprometimento.jpg',
        width: 400,
        height: 400,
        description: 'Chama eterna no centro do vazio',
        prompt: 'Eternal unwavering flame at center of absolute void, golden fire that cannot be extinguished',
      },
      {
        id: 'valor-resiliencia',
        name: 'Resiliência',
        path: '/images/home/valor-resiliencia.jpg',
        width: 400,
        height: 400,
        description: 'Fênix reformando de partículas',
        prompt: 'Phoenix silhouette reforming from scattered golden particles against black void, rebirth from chaos',
      },
    ],
  },
  {
    id: 'a-ordem',
    title: 'Página A Ordem',
    icon: '◇',
    description: 'Imagens da seção institucional da Caostologia',
    images: [
      {
        id: 'a-ordem-hero',
        name: 'Hero A Ordem',
        path: '/images/a-ordem/hero.jpg',
        width: 1920,
        height: 800,
        description: 'Interior grandioso do templo',
        prompt: 'Monumental void architecture with golden light veins, cosmic scale structure emerging from darkness',
      },
      {
        id: 'grande-visao-ordem',
        name: 'Grande Visão',
        path: '/images/a-ordem/grande-visao.jpg',
        width: 1200,
        height: 675,
        description: 'Visão cósmica espiritual',
        prompt: 'All-seeing cosmic eye in center of organized chaos, golden fractals radiating outward on black',
      },
      {
        id: 'lei-mentalismo',
        name: 'Lei do Mentalismo',
        path: '/images/a-ordem/lei-mentalismo.jpg',
        width: 600,
        height: 400,
        description: 'Mente e universo',
        prompt: 'Neural constellation network in dark void, golden thought-forms emerging from neural connections',
      },
      {
        id: 'lei-correspondencia',
        name: 'Lei da Correspondência',
        path: '/images/a-ordem/lei-correspondencia.jpg',
        width: 600,
        height: 400,
        description: 'Como acima, assim abaixo',
        prompt: 'As above so below, mirrored golden fractal patterns in infinite void, cosmic reflection',
      },
      {
        id: 'lei-vibracao',
        name: 'Lei da Vibração',
        path: '/images/a-ordem/lei-vibracao.jpg',
        width: 600,
        height: 400,
        description: 'Ondas de energia',
        prompt: 'Sound waves visualized as golden ripples in dark matter, frequency patterns in void',
      },
      {
        id: 'historico',
        name: 'Histórico',
        path: '/images/a-ordem/historico.jpg',
        width: 600,
        height: 800,
        description: 'Papiro antigo',
        prompt: 'Ancient mystery school lineage, golden thread connecting knowledge across dark ages, temporal void',
      },
    ],
  },
  {
    id: 'laboratorios',
    title: 'Laboratórios',
    icon: '⬡',
    description: 'Imagens dos laboratórios de estudo da Caostologia',
    images: [
      {
        id: 'lab-hero',
        name: 'Hero Laboratórios',
        path: '/images/laboratorios/hero.jpg',
        width: 1920,
        height: 800,
        description: 'Laboratório místico',
        prompt: 'Laboratory of the mind, dark research space with golden instruments of consciousness, void experiments',
      },
      {
        id: 'alquimia-mental',
        name: 'Alquimia Mental',
        path: '/images/laboratorios/alquimia-mental.jpg',
        width: 800,
        height: 450,
        description: 'Transformação da mente',
        prompt: 'Golden neural pathways forming in dark void, mental transmutation visualization',
      },
      {
        id: 'simbolismo',
        name: 'Simbolismo',
        path: '/images/laboratorios/simbolismo.jpg',
        width: 800,
        height: 450,
        description: 'Símbolos sagrados',
        prompt: 'Sacred symbols floating in organized dark space, golden glyphs with hidden meaning',
      },
      {
        id: 'ritualistica',
        name: 'Ritualística',
        path: '/images/laboratorios/ritualistica.jpg',
        width: 800,
        height: 450,
        description: 'Cerimônia ritual',
        prompt: 'Ceremonial space of pure darkness and golden light, intentional energy movement',
      },
      {
        id: 'hermetismo-aplicado',
        name: 'Hermetismo Aplicado',
        path: '/images/laboratorios/hermetismo-aplicado.jpg',
        width: 800,
        height: 450,
        description: 'Princípios herméticos',
        prompt: 'Hidden knowledge emerging from void, golden truth revealed in darkness',
      },
    ],
  },
  {
    id: 'symphony',
    title: 'Symphony',
    icon: '♦',
    description: 'Plataforma digital Symphony da Caostologia',
    images: [
      {
        id: 'symphony-hero',
        name: 'Hero Symphony',
        path: '/images/symphony/hero.jpg',
        width: 1920,
        height: 800,
        description: 'Plataforma futurista',
        prompt: 'Digital symphony interface in dark void, golden waveforms and frequencies, cosmic music visualization',
      },
      {
        id: 'plataforma',
        name: 'Plataforma',
        path: '/images/symphony/plataforma.jpg',
        width: 800,
        height: 450,
        description: 'Interface digital',
        prompt: 'Futuristic learning platform interface, dark UI with golden accents, digital consciousness tools',
      },
    ],
  },
  {
    id: 'contato',
    title: 'Contato',
    icon: '◎',
    description: 'Página de contato da Caostologia',
    images: [
      {
        id: 'contato-hero',
        name: 'Hero Contato',
        path: '/images/contato/hero.jpg',
        width: 1920,
        height: 600,
        description: 'Comunicação mística',
        prompt: 'Communication portal, golden energy signals traversing void space, cosmic connection point',
      },
      {
        id: 'contato-ilustracao',
        name: 'Ilustração',
        path: '/images/contato/ilustracao.jpg',
        width: 600,
        height: 600,
        description: 'Ilustração de contato',
        prompt: 'Two consciousness forms connecting through golden bridge in void, resonance and dialogue',
      },
    ],
  },
  {
    id: 'shared',
    title: 'Compartilhadas',
    icon: '⊕',
    description: 'Imagens usadas em múltiplas páginas da Caostologia',
    images: [
      {
        id: 'logo',
        name: 'Logo Principal',
        path: '/images/shared/logo.png',
        width: 400,
        height: 400,
        description: 'Logo da Caostologia',
        prompt: 'Caostologia logo, golden sacred geometry on pure black, symbol of organized chaos',
      },
      {
        id: 'og-image',
        name: 'OG Image',
        path: '/images/shared/og-image.jpg',
        width: 1200,
        height: 630,
        description: 'Imagem para redes sociais da Caostologia',
        prompt: 'Caostologia social media card, golden void aesthetics, sacred geometry and chaos motifs on black',
      },
    ],
  },
  {
    id: 'fundador',
    title: 'O Fundador',
    icon: '◇',
    description: 'Imagens da página do Dr. Diego de Araujo',
    images: [
      {
        id: 'fundador-foto-principal',
        name: 'Foto Principal',
        path: '/images/fundador/foto-principal.jpg',
        width: 600,
        height: 800,
        description: 'Foto principal do Dr. Diego de Araujo',
        prompt: 'Professional portrait photo, elegant setting, mystical atmosphere',
      },
      {
        id: 'fundador-foto-secundaria',
        name: 'Foto Origem',
        path: '/images/fundador/foto-secundaria.jpg',
        width: 600,
        height: 600,
        description: 'Foto na seção Origem e Formação',
        prompt: 'Portrait photo in study or library, intellectual atmosphere',
      },
      {
        id: 'fundador-foto-cesh',
        name: 'Foto CESH',
        path: '/images/fundador/foto-cesh.jpg',
        width: 800,
        height: 600,
        description: 'Foto na seção CESH - Centro de Excelência',
        prompt: 'Photo in professional medical or scientific setting',
      },
    ],
  },
  {
    id: 'backgrounds',
    title: 'Backgrounds & Texturas',
    icon: '▣',
    description: 'Texturas e fundos para seções do site',
    images: [
      {
        id: 'bg-void-texture',
        name: 'Textura Void',
        path: '/images/backgrounds/void-texture.jpg',
        width: 1920,
        height: 1080,
        description: 'Textura escura de fundo com ruido sutil',
        prompt: 'Deep black void texture with subtle film grain noise, barely visible golden dust particles floating',
      },
      {
        id: 'bg-particles-dark',
        name: 'Particulas Escuras',
        path: '/images/backgrounds/particles-dark.jpg',
        width: 1920,
        height: 1080,
        description: 'Campo de particulas em fundo escuro',
        prompt: 'Scattered golden particles floating in deep dark void, bokeh depth of field, micro-cosmic scale beauty',
      },
      {
        id: 'bg-sacred-geometry',
        name: 'Geometria Sagrada',
        path: '/images/backgrounds/sacred-geometry.jpg',
        width: 1920,
        height: 1080,
        description: 'Pattern de geometria sagrada sutil',
        prompt: 'Subtle sacred geometry wireframe pattern on deep black, golden Metatrons cube at very low opacity, ambient',
      },
      {
        id: 'bg-nebula-gold',
        name: 'Nebulosa Dourada',
        path: '/images/backgrounds/nebula-gold.jpg',
        width: 1920,
        height: 1080,
        description: 'Nebulosa cosmica em tons dourados',
        prompt: 'Golden cosmic nebula on pure black background, wispy ethereal clouds of warm amber light, deep space',
      },
    ],
  },
  {
    id: 'esferas',
    title: 'Esferas & Simbolos',
    icon: '◉',
    description: 'Esferas de treinamento e simbolos da Ordem',
    images: [
      {
        id: 'esfera-1',
        name: 'Esfera 1 - Inicio',
        path: '/images/esferas/esfera-1.jpg',
        width: 600,
        height: 600,
        description: 'Primeira esfera — o despertar',
        prompt: 'Single luminous golden sphere on pure black void, hairline crack revealing inner light, genesis moment',
      },
      {
        id: 'esfera-2',
        name: 'Esfera 2 - Fundamentos',
        path: '/images/esferas/esfera-2.jpg',
        width: 600,
        height: 600,
        description: 'Segunda esfera — a estrutura',
        prompt: 'Golden sphere with visible internal geometric skeleton structure, sacred geometry framework, dark background',
      },
      {
        id: 'esfera-3',
        name: 'Esfera 3 - Ascensao',
        path: '/images/esferas/esfera-3.jpg',
        width: 600,
        height: 600,
        description: 'Terceira esfera — a transcendência',
        prompt: 'Transcendent golden sphere dissolving into pure ascending light particles, cosmic liberation, void background',
      },
      {
        id: 'arvore-conhecimento',
        name: 'Arvore do Conhecimento',
        path: '/images/esferas/arvore-conhecimento.jpg',
        width: 800,
        height: 1000,
        description: 'Arvore do Conhecimento da Ordem',
        prompt: 'Tree of Knowledge with interconnected golden luminous spheres as nodes, dark void background, branches of light',
      },
    ],
  },
]

export default function ImageManager() {
  const [activeSection, setActiveSection] = useState(IMAGE_SECTIONS[0].id)
  const [uploadedImages, setUploadedImages] = useState<Record<string, string>>({})
  const [searchTerm, setSearchTerm] = useState('')

  const currentSection = IMAGE_SECTIONS.find(s => s.id === activeSection)!

  // Filtrar imagens por busca
  const filteredImages = searchTerm
    ? currentSection.images.filter(img =>
        img.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        img.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : currentSection.images

  // Estatísticas
  const totalImages = IMAGE_SECTIONS.reduce((acc, s) => acc + s.images.length, 0)
  const uploadedCount = Object.keys(uploadedImages).length

  const handleImageUpload = (imageId: string, dataUrl: string) => {
    setUploadedImages(prev => ({ ...prev, [imageId]: dataUrl }))
  }

  return (
    <Container className="py-8">
      {/* Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-4 text-center">
          <p className="text-3xl font-display text-[#C6A15B]">{totalImages}</p>
          <p className="text-[#A7A29A]/50 text-sm">Total de Imagens</p>
        </div>
        <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-4 text-center">
          <p className="text-3xl font-display text-green-500">{uploadedCount}</p>
          <p className="text-[#A7A29A]/50 text-sm">Carregadas</p>
        </div>
        <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-4 text-center">
          <p className="text-3xl font-display text-amber-500">{totalImages - uploadedCount}</p>
          <p className="text-[#A7A29A]/50 text-sm">Pendentes</p>
        </div>
        <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-4 text-center">
          <p className="text-3xl font-display text-[#C6A15B]">{IMAGE_SECTIONS.length}</p>
          <p className="text-[#A7A29A]/50 text-sm">Seções</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar - Navegação por seções */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-4 sticky top-24">
            <h2 className="text-lg font-display text-[#C6A15B] mb-4">Seções</h2>
            <nav className="space-y-2">
              {IMAGE_SECTIONS.map(section => {
                const sectionUploaded = section.images.filter(img => uploadedImages[img.id]).length
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                      activeSection === section.id
                        ? 'bg-[#C6A15B]/15 text-[#C6A15B] border-l-2 border-[#C6A15B]'
                        : 'hover:bg-[#C6A15B]/5 text-[#A7A29A]'
                    }`}
                  >
                    <span className="text-xl">{section.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{section.title}</p>
                      <p className={`text-xs ${activeSection === section.id ? 'text-[#C6A15B]/70' : 'text-[#A7A29A]/50'}`}>
                        {sectionUploaded}/{section.images.length} imagens
                      </p>
                    </div>
                    {sectionUploaded === section.images.length && (
                      <span className="text-green-500">✓</span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>
        </div>

        {/* Conteúdo principal */}
        <div className="flex-1 min-w-0">
          {/* Header da seção */}
          <div className="bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border border-[#C6A15B]/[0.15] rounded-xl p-6 mb-6">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h2 className="text-2xl font-display text-[#C6A15B] flex items-center gap-3">
                  <span>{currentSection.icon}</span>
                  {currentSection.title}
                </h2>
                <p className="text-[#A7A29A]/50 mt-1">{currentSection.description}</p>
              </div>
              <div className="flex items-center gap-2 bg-[#C6A15B]/10 px-3 py-1.5 rounded-full border border-[#C6A15B]/20">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-[#A7A29A]">
                  {currentSection.images.filter(img => uploadedImages[img.id]).length}/{currentSection.images.length}
                </span>
              </div>
            </div>

            {/* Busca */}
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Buscar imagem..."
                className="w-full px-4 py-2 pl-10 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:outline-none focus:ring-2 focus:ring-[#C6A15B]/40"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A7A29A]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          {/* Grid de imagens */}
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredImages.map(image => (
              <ImageUploadCard
                key={image.id}
                image={image}
                uploadedUrl={uploadedImages[image.id]}
                onUpload={(dataUrl) => handleImageUpload(image.id, dataUrl)}
              />
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-12 text-[#A7A29A]/30">
              Nenhuma imagem encontrada para &ldquo;{searchTerm}&rdquo;
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
