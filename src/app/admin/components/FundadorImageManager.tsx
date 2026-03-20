'use client'

import { useState, useEffect, useRef } from 'react'
import { Container } from '@/components'

interface FundadorImages {
  foto_principal_url: string | null
  foto_secundaria_url: string | null
  foto_cesh_url: string | null
}

const IMAGE_FIELDS = [
  {
    id: 'foto_principal_url',
    name: 'Foto Principal',
    description: 'Foto principal do Dr. Diego de Araujo (exibida no topo da página)',
    size: '600×800',
  },
  {
    id: 'foto_secundaria_url',
    name: 'Foto Origem e Formação',
    description: 'Foto na seção "Origem e Formação do Olhar"',
    size: '600×600',
  },
  {
    id: 'foto_cesh_url',
    name: 'Foto CESH',
    description: 'Foto na seção "O CESH – Centro de Excelência"',
    size: '800×600',
  },
]

export default function FundadorImageManager() {
  const [images, setImages] = useState<FundadorImages>({
    foto_principal_url: null,
    foto_secundaria_url: null,
    foto_cesh_url: null,
  })
  const [pendingFiles, setPendingFiles] = useState<Record<string, File>>({})
  const [previews, setPreviews] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})

  // Carregar imagens existentes
  useEffect(() => {
    async function loadImages() {
      try {
        const res = await fetch('/api/fundador')
        if (res.ok) {
          const data = await res.json()
          if (data) {
            setImages({
              foto_principal_url: data.foto_principal_url || null,
              foto_secundaria_url: data.foto_secundaria_url || null,
              foto_cesh_url: data.foto_cesh_url || null,
            })
          }
        }
      } catch (error) {
        console.error('Erro ao carregar imagens:', error)
      } finally {
        setLoading(false)
      }
    }
    loadImages()
  }, [])

  const handleFileSelect = (fieldId: string, file: File) => {
    if (!file.type.startsWith('image/')) {
      setMessage({ type: 'error', text: 'Por favor, selecione uma imagem válida' })
      return
    }

    // Criar preview
    const reader = new FileReader()
    reader.onload = (e) => {
      setPreviews(prev => ({ ...prev, [fieldId]: e.target?.result as string }))
    }
    reader.readAsDataURL(file)

    // Armazenar arquivo pendente
    setPendingFiles(prev => ({ ...prev, [fieldId]: file }))
    setMessage(null)
  }

  const handleSave = async () => {
    if (Object.keys(pendingFiles).length === 0) {
      setMessage({ type: 'error', text: 'Nenhuma imagem para salvar' })
      return
    }

    setSaving(true)
    setMessage(null)

    try {
      const uploadedUrls: Record<string, string> = {}

      // Upload de cada arquivo pendente
      for (const [fieldId, file] of Object.entries(pendingFiles)) {
        const formData = new FormData()
        formData.append('file', file)
        formData.append('path', `/images/fundador/${fieldId.replace('_url', '')}.jpg`)

        const uploadRes = await fetch('/api/admin/upload', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${getAdminPassword()}`,
          },
          body: formData,
        })

        const uploadResult = await uploadRes.json()

        if (!uploadResult.success) {
          throw new Error(uploadResult.error || 'Erro no upload')
        }

        uploadedUrls[fieldId] = uploadResult.data.url
      }

      // Salvar URLs no banco de dados
      const saveRes = await fetch('/api/fundador', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAdminPassword()}`,
        },
        body: JSON.stringify(uploadedUrls),
      })

      const saveResult = await saveRes.json()

      if (!saveResult.success) {
        throw new Error(saveResult.error || 'Erro ao salvar')
      }

      // Atualizar estado
      setImages(prev => ({ ...prev, ...uploadedUrls }))
      setPendingFiles({})
      setMessage({ type: 'success', text: 'Imagens salvas com sucesso!' })
    } catch (error) {
      console.error('Erro ao salvar:', error)
      setMessage({ type: 'error', text: error instanceof Error ? error.message : 'Erro ao salvar imagens' })
    } finally {
      setSaving(false)
    }
  }

  const getAdminPassword = () => {
    // Tentar pegar a senha do localStorage (se o usuário já logou)
    return localStorage.getItem('adminPassword') || ''
  }

  const getImageUrl = (fieldId: string) => {
    // Prioridade: preview > URL salva
    return previews[fieldId] || images[fieldId as keyof FundadorImages] || null
  }

  const hasPendingChanges = Object.keys(pendingFiles).length > 0

  if (loading) {
    return (
      <Container className="py-8">
        <div className="text-center text-[#C6A15B]">Carregando...</div>
      </Container>
    )
  }

  return (
    <Container className="py-8">
      {/* Header */}
      <div className="bg-[#141416]/80 backdrop-blur-sm border border-[#C6A15B]/[0.15] rounded-xl p-6 mb-6 shadow-sm ring-1 ring-inset ring-white/[0.05]">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-display text-[#C6A15B] flex items-center gap-3">
              <span>◈</span>
              Imagens do Fundador
            </h2>
            <p className="text-[#A7A29A]/50 mt-1">
              Gerencie as fotos exibidas na página &ldquo;O Fundador&rdquo;
            </p>
          </div>
          
          <button
            onClick={handleSave}
            disabled={!hasPendingChanges || saving}
            className={`px-6 py-3 rounded-lg font-medium transition-all flex items-center gap-2 ${
              hasPendingChanges
                ? 'bg-gradient-to-r from-gold-500 to-gold-600 text-white hover:from-gold-600 hover:to-gold-700 shadow-md'
                : 'bg-[#0B0B0D] text-[#A7A29A]/30 border border-[#C6A15B]/5 cursor-not-allowed'
            }`}
          >
            {saving ? (
              <>
                <svg className="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Salvando...
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Salvar Imagens
              </>
            )}
          </button>
        </div>

        {/* Mensagem de feedback */}
        {message && (
          <div className={`mt-4 p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-900/20 text-green-400 border border-green-500/30'
              : 'bg-red-900/20 text-red-400 border border-red-500/30'
          }`}>
            {message.text}
          </div>
        )}

        {/* Indicador de mudanças pendentes */}
        {hasPendingChanges && (
          <div className="mt-4 p-3 bg-amber-900/20 text-amber-400 border border-amber-500/30 rounded-lg flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{Object.keys(pendingFiles).length} imagem(ns) pendente(s) para salvar</span>
          </div>
        )}
      </div>

      {/* Grid de imagens */}
      <div className="grid md:grid-cols-3 gap-6">
        {IMAGE_FIELDS.map(field => {
          const imageUrl = getImageUrl(field.id)
          const isPending = !!pendingFiles[field.id]

          return (
            <div
              key={field.id}
              className={`border rounded-xl overflow-hidden shadow-sm transition-all ${
                isPending ? 'border-amber-400 ring-2 ring-amber-200' : 'border-[#C6A15B]/[0.15] ring-1 ring-inset ring-white/[0.05]'
              } bg-[#141416]/80 backdrop-blur-sm`}
            >
              {/* Área da imagem */}
              <div
                className="aspect-square relative cursor-pointer group bg-[#0B0B0D]"
                onClick={() => fileInputRefs.current[field.id]?.click()}
              >
                {imageUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={imageUrl}
                      alt={field.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="text-white text-sm font-medium">Clique para trocar</span>
                    </div>
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <svg className="w-16 h-16 text-gold-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p className="text-[#A7A29A]/50 text-sm">Clique para adicionar</p>
                  </div>
                )}

                {/* Badge de status */}
                {isPending && (
                  <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium bg-amber-500 text-white">
                    Pendente
                  </div>
                )}
                {!isPending && imageUrl && (
                  <div className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium bg-green-500 text-white">
                    ✓ Salvo
                  </div>
                )}

                <input
                  ref={el => { fileInputRefs.current[field.id] = el }}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) handleFileSelect(field.id, file)
                  }}
                />
              </div>

              {/* Informações */}
              <div className="p-4">
                <h3 className="font-semibold text-[#F3EAD8] mb-1">{field.name}</h3>
                <p className="text-[#A7A29A]/50 text-sm mb-3">{field.description}</p>
                <div className="flex items-center justify-between py-2 px-3 bg-[#0B0B0D] rounded-lg">
                  <span className="text-[#A7A29A]/50 text-xs">Tamanho ideal:</span>
                  <span className="text-gold-600 font-mono text-sm font-medium">{field.size}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Instruções */}
      <div className="mt-8 bg-[#141416]/80 backdrop-blur-sm border border-[#C6A15B]/[0.15] rounded-xl p-6 shadow-sm ring-1 ring-inset ring-white/[0.05]">
        <h3 className="font-display text-[#C6A15B] mb-3">Instruções</h3>
        <ul className="text-[#A7A29A]/70 text-sm space-y-2">
          <li className="flex items-start gap-2">
            <span className="text-[#C6A15B]">1.</span>
            <span>Clique em cada card para selecionar uma imagem</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C6A15B]">2.</span>
            <span>As imagens selecionadas ficarão marcadas como &ldquo;Pendente&rdquo;</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C6A15B]">3.</span>
            <span>Clique em &ldquo;Salvar Imagens&rdquo; para enviar todas as imagens pendentes</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#C6A15B]">4.</span>
            <span>Após salvar, as imagens aparecerão automaticamente na página &ldquo;O Fundador&rdquo;</span>
          </li>
        </ul>
      </div>
    </Container>
  )
}
