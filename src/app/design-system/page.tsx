'use client'

import { useState } from 'react'
import { Container } from '@/components'
import PlaceholderImage from '@/components/PlaceholderImage'
import {
  AnimatedContainer,
  AnimatedButton,
  AnimatedCard,
  GlowEffect,
} from '@/components/animations'

// Dados das imagens necessárias
const imageCategories = [
  {
    title: 'Home Page',
    images: [
      {
        path: '/images/home/hero-background.jpg',
        name: 'Hero Background',
        dimensions: '1920x1080',
        prompt: 'Ancient Egyptian pyramids in golden desert at sunset, mystical atmosphere, golden light rays, hieroglyphic symbols floating in the air, dramatic sky with warm amber and gold tones, cinematic composition, ultra detailed, 8k quality',
      },
      {
        path: '/images/home/quem-somos.jpg',
        name: 'Quem Somos',
        dimensions: '800x800',
        prompt: 'Hermetic symbol with golden sacred geometry, eye of Horus in the center, mystical golden glow, dark background with subtle light particles, ancient Egyptian mysticism',
      },
      {
        path: '/images/home/grande-visao.jpg',
        name: 'Grande Visão',
        dimensions: '1200x675',
        prompt: 'Mystical eye opening in cosmic space, golden and amber colors, Egyptian symbolism, stars and nebulae in background, spiritual awakening concept',
      },
      {
        path: '/images/home/camara-fundamentos.jpg',
        name: 'Câmara Fundamentos',
        dimensions: '600x600',
        prompt: 'Ancient Egyptian temple entrance with golden columns, hieroglyphic inscriptions, soft golden light coming from inside, mysterious atmosphere',
      },
      {
        path: '/images/home/camara-sabedoria.jpg',
        name: 'Câmara Sabedoria',
        dimensions: '600x600',
        prompt: 'Ancient library with golden scrolls and mystical books, Egyptian wisdom symbols, Thoth ibis head statue, warm amber lighting',
      },
      {
        path: '/images/home/camara-magister.jpg',
        name: 'Câmara Magister',
        dimensions: '600x600',
        prompt: 'Alchemical laboratory with golden equipment, flames and transmutation symbols, Egyptian alchemy, master\'s chamber with ancient artifacts',
      },
      {
        path: '/images/home/camara-ipissimus.jpg',
        name: 'Câmara Ipissimus',
        dimensions: '600x600',
        prompt: 'Sacred inner sanctum with golden altar, all-seeing eye above, cosmic energy streams, highest level of enlightenment',
      },
    ],
  },
  {
    title: 'Valores',
    images: [
      {
        path: '/images/home/valor-autenticidade.jpg',
        name: 'Autenticidade',
        dimensions: '400x400',
        prompt: 'Golden ankh symbol with light emanating, Egyptian cross of life, truth and authenticity concept, glowing golden aura',
      },
      {
        path: '/images/home/valor-integridade.jpg',
        name: 'Integridade',
        dimensions: '400x400',
        prompt: 'Feather of Maat (truth), golden balance scales, Egyptian goddess of justice symbol, integrity concept',
      },
      {
        path: '/images/home/valor-comprometimento.jpg',
        name: 'Comprometimento',
        dimensions: '400x400',
        prompt: 'Sacred flame in golden brazier, eternal fire of commitment, Egyptian temple fire, dedication concept',
      },
      {
        path: '/images/home/valor-resiliencia.jpg',
        name: 'Resiliência',
        dimensions: '400x400',
        prompt: 'Scarab beetle in gold, Egyptian symbol of rebirth, rising sun behind, transformation and resilience',
      },
    ],
  },
  {
    title: 'A Ordem',
    images: [
      {
        path: '/images/a-ordem/hero.jpg',
        name: 'Hero A Ordem',
        dimensions: '1920x800',
        prompt: 'Grand Egyptian temple interior with massive golden columns, light rays coming through ceiling, hieroglyphics on walls, sacred space',
      },
      {
        path: '/images/a-ordem/historico.jpg',
        name: 'Histórico',
        dimensions: '600x800',
        prompt: 'Ancient Egyptian papyrus scroll with golden hieroglyphics, aged paper texture, mystical symbols, sacred knowledge',
      },
    ],
  },
  {
    title: 'Laboratórios',
    images: [
      {
        path: '/images/laboratorios/alquimia-mental.jpg',
        name: 'Alquimia Mental',
        dimensions: '800x450',
        prompt: 'Mystical brain transformation, golden neural connections, alchemy of the mind, Egyptian symbols integrated',
      },
      {
        path: '/images/laboratorios/simbolismo.jpg',
        name: 'Simbolismo',
        dimensions: '800x450',
        prompt: 'Collection of sacred Egyptian symbols floating, ankh, eye of Horus, scarab, lotus flower, golden on dark',
      },
    ],
  },
]

export default function DesignSystemPage() {
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null)

  const copyPrompt = async (prompt: string, name: string) => {
    await navigator.clipboard.writeText(prompt)
    setCopiedPrompt(name)
    setTimeout(() => setCopiedPrompt(null), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-dark py-12">
      <Container>
        <AnimatedContainer direction="up">
          <h1 className="text-4xl font-display text-accent text-center mb-4">
            Design System - Referência de Imagens
          </h1>
          <p className="text-text/70 text-center max-w-2xl mx-auto mb-12">
            Guia completo de imagens necessárias com prompts prontos para usar no Freepik, Midjourney ou DALL-E.
          </p>
        </AnimatedContainer>

        {/* Instruções */}
        <AnimatedCard className="mb-12" hoverEffect="border">
          <h2 className="text-xl font-display text-accent mb-4">Como Usar</h2>
          <ol className="text-text/80 space-y-2 text-sm">
            <li>1. Clique no botão &ldquo;Copiar Prompt&rdquo; da imagem desejada</li>
            <li>2. Acesse o <a href="https://www.freepik.com/ai/image-generator" target="_blank" className="text-accent underline">Freepik AI</a> ou outro gerador de sua preferência</li>
            <li>3. Cole o prompt e gere a imagem</li>
            <li>4. Faça download e salve no caminho indicado em <code className="text-accent">/public/images/...</code></li>
            <li>5. As imagens aparecerão automaticamente no site</li>
          </ol>
        </AnimatedCard>

        {/* Categorias de Imagens */}
        {imageCategories.map((category, categoryIndex) => (
          <div key={category.title} className="mb-16">
            <AnimatedContainer delay={categoryIndex * 0.1} direction="up">
              <h2 className="text-2xl font-display text-accent mb-8 border-b border-accent/30 pb-2">
                {category.title}
              </h2>
            </AnimatedContainer>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.images.map((image, imageIndex) => (
                <AnimatedCard 
                  key={image.path} 
                  delay={imageIndex * 0.05}
                  hoverEffect="glow"
                  className="flex flex-col"
                >
                  {/* Preview da Imagem */}
                  <PlaceholderImage
                    src={image.path}
                    alt={image.name}
                    aspectRatio="video"
                    icon="symbol"
                    className="mb-4"
                  />

                  {/* Informações */}
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-text mb-1">
                      {image.name}
                    </h3>
                    <p className="text-text/50 text-xs mb-2">
                      {image.dimensions} • <code className="text-accent/70">{image.path}</code>
                    </p>
                    
                    {/* Prompt Preview */}
                    <p className="text-text/60 text-xs mb-4 line-clamp-3">
                      {image.prompt}
                    </p>
                  </div>

                  {/* Botão Copiar */}
                  <AnimatedButton
                    variant="secondary"
                    onClick={() => copyPrompt(image.prompt, image.name)}
                    className="w-full text-sm py-2"
                    enableGlow={false}
                  >
                    {copiedPrompt === image.name ? '✓ Copiado!' : 'Copiar Prompt'}
                  </AnimatedButton>
                </AnimatedCard>
              ))}
            </div>
          </div>
        ))}

        {/* Dicas */}
        <AnimatedContainer direction="up">
          <GlowEffect intensity="low">
            <div className="card p-8 text-center">
              <h2 className="text-xl font-display text-accent mb-4">
                Dicas para Melhor Resultado
              </h2>
              <div className="grid sm:grid-cols-3 gap-6 text-sm text-text/70">
                <div>
                  <h3 className="text-accent font-semibold mb-2">Freepik AI</h3>
                  <p>Use estilo &ldquo;Cinematic&rdquo; ou &ldquo;Fantasy&rdquo; para melhor resultado</p>
                </div>
                <div>
                  <h3 className="text-accent font-semibold mb-2">Midjourney</h3>
                  <p>Adicione &ldquo;--ar 16:9 --v 6 --s 750&rdquo; ao final do prompt</p>
                </div>
                <div>
                  <h3 className="text-accent font-semibold mb-2">DALL-E</h3>
                  <p>Adicione &ldquo;8k quality, ultra detailed&rdquo; para mais detalhes</p>
                </div>
              </div>
            </div>
          </GlowEffect>
        </AnimatedContainer>

        {/* Link para documentação completa */}
        <div className="text-center mt-12">
          <p className="text-text/50 text-sm">
            Documentação completa disponível em: <code className="text-accent">/docs/IMAGENS_PROMPTS.md</code>
          </p>
        </div>
      </Container>
    </div>
  )
}
