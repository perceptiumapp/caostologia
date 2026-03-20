'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  PageTransition,
  AnimatedContainer,
} from '@/components/animations'
import { FloatingOrb, NoiseOverlay } from '@/components/effects'

interface Video {
  id: string
  titulo: string
  descricao: string
  youtube_url: string
  youtube_id: string
  thumbnail_url: string
  categoria: string
  duracao: string
  destaque: boolean
}

export default function VideosPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [categoria, setCategoria] = useState<string>('todas')

  useEffect(() => {
    async function loadVideos() {
      try {
        const response = await fetch('/api/videos')
        const data = await response.json()
        if (data.success) {
          setVideos(data.videos)
        }
      } catch (error) {
        console.error('Erro ao carregar videos:', error)
      } finally {
        setLoading(false)
      }
    }
    loadVideos()
  }, [])

  // Categorias unicas
  const categorias = ['todas', ...new Set(videos.map(v => v.categoria))]

  // Filtrar videos
  const videosFiltrados = categoria === 'todas'
    ? videos
    : videos.filter(v => v.categoria === categoria)

  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen bg-[#050505]">
        {/* Hero */}
        <section className="relative py-32 sm:py-40 overflow-hidden">
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0B0B0D] via-[#050505] to-[#050505]" />
          <FloatingOrb className="w-[600px] h-[600px] bg-[#C6A15B]/[0.03] blur-[150px] top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" delay={0} />
          <FloatingOrb className="w-[400px] h-[400px] bg-[#C6A15B]/[0.02] blur-[120px] bottom-1/4 left-1/4" delay={4} />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10 text-center">
            <AnimatedContainer delay={0.2} direction="up">
              <div className="flex items-center justify-center gap-4 mb-6">
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C6A15B]/60" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C6A15B]/60" />
              </div>

              <h1 className="text-4xl sm:text-5xl font-display text-[#F3EAD8] mb-4">
                PALESTRAS GRATUITAS
              </h1>
              <p className="text-[#A7A29A] max-w-2xl mx-auto text-lg">
                Conhecimento ancestral disponivel para todos os buscadores da verdade
              </p>
            </AnimatedContainer>
          </div>
        </section>

        {/* Filtros */}
        <section className="py-8 bg-[#0B0B0D] border-b border-[#C6A15B]/10">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categorias.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoria(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    categoria === cat
                      ? 'bg-[#C6A15B] text-[#050505] shadow-md'
                      : 'bg-[#141416] text-[#A7A29A] hover:text-[#F3EAD8] border border-[#C6A15B]/10 hover:border-[#C6A15B]/30'
                  }`}
                >
                  {cat === 'todas' ? 'Todas' : cat.charAt(0).toUpperCase() + cat.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Lista de Videos */}
        <section className="py-16 sm:py-20 bg-[#050505]">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="aspect-video bg-[#C6A15B]/10 rounded-lg mb-4"></div>
                    <div className="h-5 bg-[#C6A15B]/10 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-[#C6A15B]/5 rounded w-full"></div>
                  </div>
                ))}
              </div>
            ) : videosFiltrados.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-6" />
                <h3 className="text-xl font-display text-[#F3EAD8] mb-2">
                  Nenhum video encontrado
                </h3>
                <p className="text-[#A7A29A]">
                  Em breve teremos novos conteudos disponiveis.
                </p>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {videosFiltrados.map((video, index) => (
                  <AnimatedContainer key={video.id} delay={index * 0.05} direction="up">
                    <Link href={`/videos/${video.id}`} className="group block">
                      <div className="border border-[#C6A15B]/8 rounded-xl overflow-hidden hover:border-[#C6A15B]/25 transition-all duration-300 hover:shadow-[0_0_30px_rgba(198,161,91,0.05)]" style={{ backgroundColor: '#141416' }}>
                        {/* Thumbnail */}
                        <div className="relative aspect-video overflow-hidden">
                          {video.thumbnail_url ? (
                            <Image
                              src={video.thumbnail_url}
                              alt={video.titulo}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#0B0B0D] to-[#141416] flex items-center justify-center">
                              <div className="w-2 h-2 rounded-full bg-[#C6A15B]/40" />
                            </div>
                          )}

                          {/* Play Button */}
                          <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                            <div className="w-16 h-16 rounded-full bg-[#050505]/80 border border-[#C6A15B]/30 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:border-[#C6A15B]/60 transition-all">
                              <svg className="w-7 h-7 text-[#C6A15B] ml-1" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M8 5v14l11-7z" />
                              </svg>
                            </div>
                          </div>

                          {/* Duracao */}
                          {video.duracao && (
                            <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/80 text-[#F3EAD8] text-xs rounded">
                              {video.duracao}
                            </div>
                          )}

                          {/* Badge Destaque */}
                          {video.destaque && (
                            <div className="absolute top-3 left-3 px-3 py-1 bg-[#C6A15B] text-[#050505] text-xs rounded-full font-semibold">
                              DESTAQUE
                            </div>
                          )}
                        </div>

                        {/* Info */}
                        <div className="p-5">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs text-[#C6A15B] bg-[#C6A15B]/10 px-2 py-0.5 rounded">
                              {video.categoria}
                            </span>
                          </div>
                          <h3 className="text-[#F3EAD8] font-semibold text-base line-clamp-2 group-hover:text-[#C6A15B] transition-colors mb-2">
                            {video.titulo}
                          </h3>
                          <p className="text-[#A7A29A] text-sm line-clamp-2">
                            {video.descricao}
                          </p>
                        </div>
                      </div>
                    </Link>
                  </AnimatedContainer>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-[#0B0B0D]">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 text-center">
            <AnimatedContainer direction="up">
              <h2 className="text-2xl sm:text-3xl font-display text-[#F3EAD8] mb-4">
                Quer aprofundar seus estudos?
              </h2>
              <p className="text-[#A7A29A] mb-8 max-w-2xl mx-auto">
                Alem das palestras gratuitas, membros da Ordem tem acesso a conteudos exclusivos e cursos completos.
              </p>
              <Link
                href="/filiacao"
                className="inline-flex items-center gap-2 px-8 py-3 border border-[#C6A15B]/40 text-[#C6A15B] rounded-lg hover:bg-[#C6A15B]/10 hover:border-[#C6A15B]/60 transition-all font-semibold"
              >
                Solicitar Filiacao
              </Link>
            </AnimatedContainer>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
