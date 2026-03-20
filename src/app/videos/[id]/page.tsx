'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useParams } from 'next/navigation'
import {
  PageTransition,
  AnimatedContainer,
} from '@/components/animations'
import { FloatingOrb, NoiseOverlay } from '@/components/effects'

interface Video {
  id: string
  titulo: string
  descricao: string
  descricao_completa: string
  youtube_url: string
  youtube_id: string
  thumbnail_url: string
  categoria: string
  duracao: string
  destaque: boolean
  created_at: string
}

export default function VideoPage() {
  const params = useParams()
  const [video, setVideo] = useState<Video | null>(null)
  const [relacionados, setRelacionados] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadVideo() {
      try {
        const response = await fetch(`/api/videos/${params.id}`)
        const data = await response.json()

        if (data.success) {
          setVideo(data.video)
          setRelacionados(data.relacionados || [])
        } else {
          setError('Video nao encontrado')
        }
      } catch (err) {
        console.error('Erro ao carregar video:', err)
        setError('Erro ao carregar video')
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      loadVideo()
    }
  }, [params.id])

  if (loading) {
    return (
      <PageTransition enableGlow={false}>
        <NoiseOverlay opacity={0.025} />
        <div className="min-h-screen bg-[#050505] py-20">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
            <div className="animate-pulse">
              <div className="aspect-video bg-[#C6A15B]/10 rounded-xl mb-6"></div>
              <div className="h-8 bg-[#C6A15B]/10 rounded w-3/4 mb-4"></div>
              <div className="h-4 bg-[#C6A15B]/5 rounded w-full mb-2"></div>
              <div className="h-4 bg-[#C6A15B]/5 rounded w-2/3"></div>
            </div>
          </div>
        </div>
      </PageTransition>
    )
  }

  if (error || !video) {
    return (
      <PageTransition enableGlow={false}>
        <NoiseOverlay opacity={0.025} />
        <div className="min-h-screen bg-[#050505] flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent mx-auto mb-6" />
            <h1 className="text-2xl font-display text-[#F3EAD8] mb-4">
              {error || 'Video nao encontrado'}
            </h1>
            <Link
              href="/videos"
              className="text-[#C6A15B] hover:text-[#C6A15B]/80 font-semibold transition-colors"
            >
              ← Voltar para videos
            </Link>
          </div>
        </div>
      </PageTransition>
    )
  }

  // Construir URL do embed do YouTube
  const embedUrl = video.youtube_id
    ? `https://www.youtube.com/embed/${video.youtube_id}?rel=0&modestbranding=1`
    : null

  return (
    <PageTransition enableGlow={false}>
      <NoiseOverlay opacity={0.025} />
      <div className="min-h-screen bg-[#050505]">
        {/* Header */}
        <section className="bg-[#0B0B0D] py-6 border-b border-[#C6A15B]/10">
          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 text-[#C6A15B] hover:text-[#C6A15B]/80 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar para Palestras
            </Link>
          </div>
        </section>

        {/* Conteudo */}
        <section className="relative py-10 sm:py-16">
          <FloatingOrb className="w-[500px] h-[500px] bg-[#C6A15B]/[0.02] blur-[140px] top-1/4 right-0" delay={2} />

          <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Video Principal */}
              <div className="lg:col-span-2">
                <AnimatedContainer direction="up">
                  {/* Player */}
                  <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl bg-black mb-6 border border-[#C6A15B]/8">
                    {embedUrl ? (
                      <iframe
                        src={embedUrl}
                        title={video.titulo}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0B0B0D] to-[#141416]">
                        <div className="w-3 h-3 rounded-full bg-[#C6A15B]/40" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="rounded-xl border border-[#C6A15B]/8 p-6 sm:p-8" style={{ backgroundColor: '#141416' }}>
                    {/* Categoria e Duracao */}
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <span className="text-sm text-[#C6A15B] bg-[#C6A15B]/10 px-3 py-1 rounded-full border border-[#C6A15B]/20">
                        {video.categoria}
                      </span>
                      {video.duracao && (
                        <span className="text-sm text-[#A7A29A] flex items-center gap-1">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {video.duracao}
                        </span>
                      )}
                      {video.destaque && (
                        <span className="text-sm text-[#050505] bg-[#C6A15B] px-3 py-1 rounded-full font-semibold">
                          DESTAQUE
                        </span>
                      )}
                    </div>

                    {/* Titulo */}
                    <h1 className="text-2xl sm:text-3xl font-display text-[#F3EAD8] mb-6">
                      {video.titulo}
                    </h1>

                    {/* Descricao */}
                    <div className="max-w-none">
                      <p className="text-[#A7A29A] leading-relaxed whitespace-pre-line">
                        {video.descricao_completa || video.descricao}
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="my-8 flex items-center gap-4">
                      <div className="flex-1 h-px bg-[#C6A15B]/10"></div>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/40" />
                      <div className="flex-1 h-px bg-[#C6A15B]/10"></div>
                    </div>

                    {/* CTA */}
                    <div className="bg-[#0B0B0D] rounded-lg p-6 text-center border border-[#C6A15B]/8">
                      <p className="text-[#A7A29A] mb-4">
                        Gostou deste conteudo? Aprofunde seus conhecimentos tornando-se um membro da Ordem.
                      </p>
                      <Link
                        href="/filiacao"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#C6A15B]/40 text-[#C6A15B] rounded-lg hover:bg-[#C6A15B]/10 hover:border-[#C6A15B]/60 transition-all font-semibold"
                      >
                        Solicitar Filiacao
                      </Link>
                    </div>
                  </div>
                </AnimatedContainer>
              </div>

              {/* Sidebar - Videos Relacionados */}
              <div className="lg:col-span-1">
                <AnimatedContainer delay={0.2} direction="right">
                  <div className="sticky top-24">
                    <h3 className="text-lg font-display text-[#F3EAD8] mb-6 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]" />
                      Videos Relacionados
                    </h3>

                    {relacionados.length === 0 ? (
                      <p className="text-[#A7A29A] text-sm">
                        Nenhum video relacionado encontrado.
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {relacionados.map((rel) => (
                          <Link
                            key={rel.id}
                            href={`/videos/${rel.id}`}
                            className="group flex gap-3 rounded-lg border border-[#C6A15B]/8 overflow-hidden hover:border-[#C6A15B]/25 transition-all hover:shadow-[0_0_20px_rgba(198,161,91,0.05)]"
                            style={{ backgroundColor: '#141416' }}
                          >
                            {/* Thumbnail */}
                            <div className="relative w-32 flex-shrink-0">
                              <div className="aspect-video relative">
                                {rel.thumbnail_url ? (
                                  <Image
                                    src={rel.thumbnail_url}
                                    alt={rel.titulo}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0D] to-[#141416] flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#C6A15B]/40" />
                                  </div>
                                )}

                                {/* Play Icon */}
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                                  <div className="w-8 h-8 rounded-full bg-[#050505]/80 border border-[#C6A15B]/30 flex items-center justify-center">
                                    <svg className="w-3 h-3 text-[#C6A15B] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                  </div>
                                </div>

                                {/* Duracao */}
                                {rel.duracao && (
                                  <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 text-[#F3EAD8] text-[10px] rounded">
                                    {rel.duracao}
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Info */}
                            <div className="flex-1 py-2 pr-3">
                              <h4 className="text-sm font-medium text-[#F3EAD8] line-clamp-2 group-hover:text-[#C6A15B] transition-colors">
                                {rel.titulo}
                              </h4>
                              <p className="text-xs text-[#A7A29A] mt-1">
                                {rel.categoria}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    )}

                    {/* Ver Mais */}
                    <div className="mt-6 text-center">
                      <Link
                        href="/videos"
                        className="text-[#C6A15B] hover:text-[#C6A15B]/80 text-sm font-semibold transition-colors"
                      >
                        Ver Todas as Palestras →
                      </Link>
                    </div>
                  </div>
                </AnimatedContainer>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
