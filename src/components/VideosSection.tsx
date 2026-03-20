'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatedContainer } from '@/components/animations'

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

export default function VideosSection() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadVideos() {
      try {
        const response = await fetch('/api/videos?limit=4')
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

  if (loading) {
    return (
      <section className="py-16 sm:py-24" style={{ backgroundColor: '#0B0B0D' }}>
        <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-8 bg-[#C6A15B]/10 rounded w-48 mx-auto mb-4" />
              <div className="h-4 bg-[#C6A15B]/5 rounded w-64 mx-auto" />
            </div>
          </div>
        </div>
      </section>
    )
  }

  if (videos.length === 0) return null

  return (
    <section className="py-16 sm:py-24" style={{ backgroundColor: '#0B0B0D' }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/15 to-transparent" />

      <div className="w-full max-w-[1200px] mx-auto px-5 sm:px-6 lg:px-8">
        <AnimatedContainer direction="up" className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-px bg-gradient-to-r from-transparent to-[#C6A15B]/30" />
            <div className="w-2 h-2 rounded-full bg-[#C6A15B]/30" />
            <div className="w-16 h-px bg-gradient-to-l from-transparent to-[#C6A15B]/30" />
          </div>

          <h2 className="text-3xl sm:text-4xl font-display font-light text-[#F3EAD8] mb-4">
            PALESTRAS GRATUITAS
          </h2>
          <p className="text-[#A7A29A] max-w-2xl mx-auto">
            Explore nosso acervo de palestras e ensinamentos. Conhecimento disponível para todos os buscadores.
          </p>
        </AnimatedContainer>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video, index) => (
            <AnimatedContainer key={video.id} delay={index * 0.1} direction="up">
              <Link href={`/videos/${video.id}`} className="group block">
                <div className="border border-[#C6A15B]/8 overflow-hidden hover:border-[#C6A15B]/25 transition-all duration-500" style={{ backgroundColor: '#141416' }}>
                  <div className="relative aspect-video overflow-hidden">
                    {video.thumbnail_url ? (
                      <Image
                        src={video.thumbnail_url}
                        alt={video.titulo}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#141416] to-[#0B0B0D] flex items-center justify-center">
                        <svg className="w-10 h-10 text-[#C6A15B]/20" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                    )}

                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/50 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-[#C6A15B]/20 border border-[#C6A15B]/30 flex items-center justify-center group-hover:bg-[#C6A15B]/30 group-hover:scale-110 transition-all">
                        <svg className="w-5 h-5 text-[#C6A15B] ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                      </div>
                    </div>

                    {video.duracao && (
                      <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 text-[#F3EAD8] text-xs">
                        {video.duracao}
                      </div>
                    )}

                    {video.destaque && (
                      <div className="absolute top-2 left-2 px-2 py-1 bg-[#C6A15B] text-[#050505] text-xs font-semibold tracking-wider uppercase">
                        Destaque
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <h3 className="text-[#F3EAD8] font-light text-sm line-clamp-2 group-hover:text-[#C6A15B] transition-colors mb-2 font-display">
                      {video.titulo}
                    </h3>
                    <p className="text-[#A7A29A]/60 text-xs line-clamp-2">
                      {video.descricao}
                    </p>
                  </div>
                </div>
              </Link>
            </AnimatedContainer>
          ))}
        </div>

        <AnimatedContainer delay={0.5} direction="up" className="text-center mt-10">
          <Link
            href="/videos"
            className="group inline-flex items-center gap-3 px-8 py-3 border border-[#C6A15B]/30 text-[#C6A15B] text-xs font-sans font-medium tracking-[0.15em] uppercase hover:border-[#C6A15B]/60 hover:shadow-[0_0_30px_rgba(198,161,91,0.1)] transition-all duration-500"
          >
            <span>Ver Todas as Palestras</span>
            <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </AnimatedContainer>
      </div>
    </section>
  )
}
