'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import { Container } from '@/components'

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
  ordem: number
  destaque: boolean
  ativo: boolean
  created_at: string
}

const CATEGORIAS = ['palestra', 'aula', 'meditacao', 'entrevista', 'especial']

export default function VideosManager() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingVideo, setEditingVideo] = useState<Video | null>(null)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const [formData, setFormData] = useState({
    titulo: '',
    descricao: '',
    descricao_completa: '',
    youtube_url: '',
    categoria: 'palestra',
    duracao: '',
    ordem: 0,
    destaque: false,
    ativo: true,
  })

  useEffect(() => {
    loadVideos()
  }, [])

  const getAdminPassword = () => {
    return localStorage.getItem('adminPassword') || ''
  }

  const loadVideos = async () => {
    try {
      const response = await fetch('/api/videos?all=true')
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

  const resetForm = () => {
    setFormData({
      titulo: '',
      descricao: '',
      descricao_completa: '',
      youtube_url: '',
      categoria: 'palestra',
      duracao: '',
      ordem: videos.length,
      destaque: false,
      ativo: true,
    })
    setEditingVideo(null)
    setShowForm(false)
  }

  const handleEdit = (video: Video) => {
    setFormData({
      titulo: video.titulo,
      descricao: video.descricao || '',
      descricao_completa: video.descricao_completa || '',
      youtube_url: video.youtube_url,
      categoria: video.categoria || 'palestra',
      duracao: video.duracao || '',
      ordem: video.ordem || 0,
      destaque: video.destaque || false,
      ativo: video.ativo !== false,
    })
    setEditingVideo(video)
    setShowForm(true)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage(null)

    try {
      const url = editingVideo
        ? `/api/videos/${editingVideo.id}`
        : '/api/videos'

      const response = await fetch(url, {
        method: editingVideo ? 'PUT' : 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAdminPassword()}`,
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: 'success', text: editingVideo ? 'Video atualizado!' : 'Video criado!' })
        resetForm()
        loadVideos()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erro ao salvar' })
      }
    } catch (error) {
      console.error('Erro:', error)
      setMessage({ type: 'error', text: 'Erro ao salvar video' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Tem certeza que deseja excluir este video?')) return

    try {
      const response = await fetch(`/api/videos/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${getAdminPassword()}`,
        },
      })

      const data = await response.json()

      if (data.success) {
        setMessage({ type: 'success', text: 'Video excluido!' })
        loadVideos()
      } else {
        setMessage({ type: 'error', text: data.error || 'Erro ao excluir' })
      }
    } catch (error) {
      console.error('Erro:', error)
      setMessage({ type: 'error', text: 'Erro ao excluir video' })
    }
  }

  const toggleStatus = async (video: Video, field: 'ativo' | 'destaque') => {
    try {
      const response = await fetch(`/api/videos/${video.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAdminPassword()}`,
        },
        body: JSON.stringify({ [field]: !video[field] }),
      })

      const data = await response.json()
      if (data.success) {
        loadVideos()
      }
    } catch (error) {
      console.error('Erro:', error)
    }
  }

  return (
    <Container>
      <div className="rounded-xl bg-[#141416]/80 backdrop-blur-sm border border-[#C6A15B]/[0.15] shadow-sm overflow-hidden ring-1 ring-inset ring-white/[0.05]">
        {/* Header */}
        <div className="p-6 border-b border-[#C6A15B]/10" style={{ backgroundColor: '#0B0B0D' }}>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h2 className="text-2xl font-display text-[#F3EAD8]">Gerenciar Videos</h2>
              <p className="text-[#A7A29A]/50 text-sm mt-1">
                {videos.length} video(s) cadastrado(s)
              </p>
            </div>
            <button
              onClick={() => {
                resetForm()
                setShowForm(!showForm)
              }}
              className="px-4 py-2 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors font-medium flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Novo Video
            </button>
          </div>
        </div>

        {/* Mensagem */}
        {message && (
          <div className={`mx-6 mt-4 p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-900/20 text-green-400 border border-green-500/30'
              : 'bg-red-900/20 text-red-400 border border-red-500/30'
          }`}>
            {message.text}
          </div>
        )}

        {/* Formulario */}
        {showForm && (
          <div className="p-6 border-b border-[#C6A15B]/10" style={{ backgroundColor: '#0B0B0D' }}>
            <h3 className="text-lg font-semibold text-[#F3EAD8] mb-4">
              {editingVideo ? 'Editar Video' : 'Novo Video'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                {/* Titulo */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Titulo *
                  </label>
                  <input
                    type="text"
                    value={formData.titulo}
                    onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                    required
                  />
                </div>

                {/* URL do YouTube */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    URL do YouTube *
                  </label>
                  <input
                    type="url"
                    value={formData.youtube_url}
                    onChange={(e) => setFormData({ ...formData, youtube_url: e.target.value })}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                    required
                  />
                </div>

                {/* Descricao Curta */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Descricao Curta
                  </label>
                  <textarea
                    value={formData.descricao}
                    onChange={(e) => setFormData({ ...formData, descricao: e.target.value })}
                    rows={2}
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                  />
                </div>

                {/* Descricao Completa */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Descricao Completa
                  </label>
                  <textarea
                    value={formData.descricao_completa}
                    onChange={(e) => setFormData({ ...formData, descricao_completa: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                  />
                </div>

                {/* Categoria */}
                <div>
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Categoria
                  </label>
                  <select
                    value={formData.categoria}
                    onChange={(e) => setFormData({ ...formData, categoria: e.target.value })}
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                  >
                    {CATEGORIAS.map((cat) => (
                      <option key={cat} value={cat} className="bg-[#0B0B0D] text-[#F3EAD8]">
                        {cat.charAt(0).toUpperCase() + cat.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Duracao */}
                <div>
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Duracao
                  </label>
                  <input
                    type="text"
                    value={formData.duracao}
                    onChange={(e) => setFormData({ ...formData, duracao: e.target.value })}
                    placeholder="ex: 45:30"
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                  />
                </div>

                {/* Ordem */}
                <div>
                  <label className="block text-sm font-medium text-[#A7A29A] mb-1">
                    Ordem
                  </label>
                  <input
                    type="number"
                    value={formData.ordem}
                    onChange={(e) => setFormData({ ...formData, ordem: parseInt(e.target.value) || 0 })}
                    className="w-full px-4 py-2 bg-[#0B0B0D] border border-[#C6A15B]/20 rounded-lg text-[#F3EAD8] placeholder:text-[#A7A29A]/30 focus:ring-2 focus:ring-[#C6A15B]/20 focus:border-[#C6A15B]/40"
                  />
                </div>

                {/* Checkboxes */}
                <div className="flex items-center gap-6">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.destaque}
                      onChange={(e) => setFormData({ ...formData, destaque: e.target.checked })}
                      className="w-4 h-4 text-gold-600 border-gold-300 rounded focus:ring-gold-500"
                    />
                    <span className="text-sm text-[#A7A29A]">Destaque</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.ativo}
                      onChange={(e) => setFormData({ ...formData, ativo: e.target.checked })}
                      className="w-4 h-4 text-gold-600 border-gold-300 rounded focus:ring-gold-500"
                    />
                    <span className="text-sm text-[#A7A29A]">Ativo</span>
                  </label>
                </div>
              </div>

              {/* Botoes */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2 bg-gold-600 text-white rounded-lg hover:bg-gold-700 transition-colors font-medium disabled:opacity-50"
                >
                  {saving ? 'Salvando...' : (editingVideo ? 'Atualizar' : 'Criar Video')}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-2 bg-[#141416] text-[#A7A29A] border border-[#C6A15B]/10 rounded-lg hover:bg-[#C6A15B]/10 transition-colors font-medium"
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Videos */}
        <div className="p-6">
          {loading ? (
            <div className="text-center py-10">
              <div className="animate-spin w-8 h-8 border-2 border-[#C6A15B] border-t-transparent rounded-full mx-auto"></div>
            </div>
          ) : videos.length === 0 ? (
            <div className="text-center py-10">
              <span className="text-4xl text-[#C6A15B]/30 mb-4 block">&#127916;</span>
              <p className="text-[#A7A29A]/50">Nenhum video cadastrado</p>
            </div>
          ) : (
            <div className="space-y-4">
              {videos.map((video) => (
                <div
                  key={video.id}
                  className={`flex flex-col sm:flex-row gap-4 p-4 rounded-lg border transition-all ${
                    video.ativo
                      ? 'bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border-[#C6A15B]/[0.15] hover:border-[#C6A15B]/30'
                      : 'bg-[#0B0B0D] border-[#A7A29A]/10 opacity-60'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="w-full sm:w-40 flex-shrink-0">
                    <div className="aspect-video relative rounded-lg overflow-hidden bg-[#0B0B0D]">
                      {video.thumbnail_url ? (
                        <Image
                          src={video.thumbnail_url}
                          alt={video.titulo}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#0B0B0D] to-[#141416]">
                          <span className="text-2xl text-gold-400">&#x13080;</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-start gap-2 mb-2">
                      <h4 className="font-semibold text-[#F3EAD8] flex-1">
                        {video.titulo}
                      </h4>
                      {video.destaque && (
                        <span className="text-xs bg-[#C6A15B]/20 text-[#C6A15B] px-2 py-0.5 rounded">
                          Destaque
                        </span>
                      )}
                      {!video.ativo && (
                        <span className="text-xs bg-[#A7A29A]/10 text-[#A7A29A]/50 px-2 py-0.5 rounded">
                          Inativo
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-[#A7A29A]/60 mb-2 line-clamp-2">
                      {video.descricao}
                    </p>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#A7A29A]/40">
                      <span className="bg-[#0B0B0D] border border-[#C6A15B]/10 px-2 py-0.5 rounded">
                        {video.categoria}
                      </span>
                      {video.duracao && (
                        <span>{video.duracao}</span>
                      )}
                      <span>Ordem: {video.ordem}</span>
                    </div>
                  </div>

                  {/* Acoes */}
                  <div className="flex sm:flex-col gap-2 sm:w-auto">
                    <button
                      onClick={() => handleEdit(video)}
                      className="flex-1 sm:flex-none px-3 py-1.5 text-sm bg-blue-900/20 text-blue-400 rounded hover:bg-blue-900/30 transition-colors"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => toggleStatus(video, 'destaque')}
                      className={`flex-1 sm:flex-none px-3 py-1.5 text-sm rounded transition-colors ${
                        video.destaque
                          ? 'bg-[#C6A15B]/20 text-[#C6A15B] hover:bg-[#C6A15B]/30'
                          : 'bg-[#A7A29A]/10 text-[#A7A29A]/50 hover:bg-[#A7A29A]/20'
                      }`}
                    >
                      {video.destaque ? '\u2605' : '\u2606'}
                    </button>
                    <button
                      onClick={() => toggleStatus(video, 'ativo')}
                      className={`flex-1 sm:flex-none px-3 py-1.5 text-sm rounded transition-colors ${
                        video.ativo
                          ? 'bg-green-900/20 text-green-400 hover:bg-green-900/30'
                          : 'bg-[#A7A29A]/10 text-[#A7A29A]/50 hover:bg-[#A7A29A]/20'
                      }`}
                    >
                      {video.ativo ? 'On' : 'Off'}
                    </button>
                    <button
                      onClick={() => handleDelete(video.id)}
                      className="flex-1 sm:flex-none px-3 py-1.5 text-sm bg-red-900/20 text-red-400 rounded hover:bg-red-900/30 transition-colors"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Container>
  )
}
