'use client'

import { useState, useRef, useEffect } from 'react'

interface ImageInfo {
  id: string
  name: string
  path: string
  width: number
  height: number
  description: string
  prompt: string
}

interface ImageUploadCardProps {
  image: ImageInfo
  uploadedUrl?: string
  onUpload: (dataUrl: string) => void
}

export default function ImageUploadCard({ image, uploadedUrl, onUpload }: ImageUploadCardProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(uploadedUrl || null)
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null)
  const [isCopied, setIsCopied] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [existsOnServer, setExistsOnServer] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Verificar se a imagem já existe no servidor
  useEffect(() => {
    const checkImage = async () => {
      try {
        const response = await fetch(image.path, { method: 'HEAD' })
        if (response.ok) {
          setExistsOnServer(true)
          setPreviewUrl(image.path)
        }
      } catch {
        // Imagem não existe
      }
    }
    checkImage()
  }, [image.path])

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) {
      processFile(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      processFile(file)
    }
  }

  const processFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione uma imagem válida')
      return
    }

    // Preview local primeiro
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target?.result as string
      setPreviewUrl(dataUrl)

      // Obter dimensões da imagem
      const img = new Image()
      img.onload = () => {
        setImageSize({ width: img.width, height: img.height })
      }
      img.src = dataUrl
    }
    reader.readAsDataURL(file)

    // Upload para o servidor
    setIsUploading(true)
    setUploadStatus('idle')

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('path', image.path)

      const adminPassword = localStorage.getItem('adminPassword') || ''

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminPassword}`,
        },
        body: formData,
      })

      const result = await response.json()

      if (result.success) {
        setUploadStatus('success')
        setExistsOnServer(true)

        // Se for imagem do fundador, atualizar no banco de dados
        if (image.id.startsWith('fundador-')) {
          const fieldName = image.id === 'fundador-foto-principal'
            ? 'foto_principal_url'
            : image.id === 'fundador-foto-secundaria'
            ? 'foto_secundaria_url'
            : 'foto_cesh_url'

          try {
            await fetch('/api/fundador', {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${adminPassword}`,
              },
              body: JSON.stringify({ [fieldName]: result.data.url }),
            })
          } catch (err) {
            console.error('Erro ao atualizar URL do fundador:', err)
          }
        }

        onUpload(result.data?.url || image.path)
      } else {
        setUploadStatus('error')
        alert(result.error || 'Erro ao fazer upload')
      }
    } catch (error) {
      console.error('Erro no upload:', error)
      setUploadStatus('error')
      alert('Erro ao fazer upload da imagem')
    } finally {
      setIsUploading(false)
    }
  }

  const copyPrompt = async () => {
    await navigator.clipboard.writeText(image.prompt)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const getAspectRatio = () => {
    const ratio = image.width / image.height
    if (ratio > 1.7) return 'aspect-video'
    if (ratio < 0.8) return 'aspect-[3/4]'
    if (ratio === 1) return 'aspect-square'
    return 'aspect-[4/3]'
  }

  const getSizeCategory = () => {
    const pixels = image.width * image.height
    if (pixels > 1500000) return { label: 'Grande', color: 'text-red-400' }
    if (pixels > 500000) return { label: 'Média', color: 'text-amber-400' }
    return { label: 'Pequena', color: 'text-green-400' }
  }

  const isCorrectSize = imageSize
    ? imageSize.width === image.width && imageSize.height === image.height
    : false

  const sizeCategory = getSizeCategory()

  return (
    <div className={`bg-[#141416]/80 backdrop-blur-sm ring-1 ring-inset ring-white/[0.05] border rounded-xl overflow-hidden transition-all duration-300 ${
      previewUrl ? 'border-green-500/30' : isDragging ? 'border-[#C6A15B]/50' : 'border-[#C6A15B]/[0.15]'
    }`}>
      {/* Preview / Upload area */}
      <div
        className={`relative ${getAspectRatio()} cursor-pointer group`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt={image.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-sm font-medium">Clique para trocar</span>
            </div>
            {/* Badge de status */}
            <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
              {isUploading && (
                <div className="px-2 py-1 rounded text-xs font-medium bg-[#C6A15B] text-white flex items-center gap-1">
                  <svg className="animate-spin w-3 h-3" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Enviando...
                </div>
              )}
              {!isUploading && existsOnServer && (
                <div className="px-2 py-1 rounded text-xs font-medium bg-green-500 text-white">
                  ✓ Salvo
                </div>
              )}
              {imageSize && (
                <div className={`px-2 py-1 rounded text-xs font-medium ${
                  isCorrectSize ? 'bg-green-500 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {isCorrectSize ? '✓ Tamanho ideal' : `${imageSize.width}×${imageSize.height}`}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className={`absolute inset-0 flex flex-col items-center justify-center transition-colors ${
            isDragging ? 'bg-[#C6A15B]/10' : 'bg-[#0B0B0D]'
          }`}>
            <svg className="w-12 h-12 text-[#C6A15B]/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-[#A7A29A]/50 text-sm text-center px-4">
              {isDragging ? 'Solte a imagem aqui' : 'Arraste uma imagem ou clique para selecionar'}
            </p>
          </div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Informações */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-[#F3EAD8]">{image.name}</h3>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-[#C6A15B] hover:text-[#C6A15B]/80 p-1"
          >
            <svg className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        <p className="text-[#A7A29A]/60 text-sm mb-3">{image.description}</p>

        {/* Tamanho recomendado */}
        <div className="flex items-center justify-between py-2 px-3 bg-[#0B0B0D] rounded-lg mb-3">
          <span className="text-[#A7A29A]/50 text-xs">Tamanho ideal:</span>
          <span className="text-[#C6A15B] font-mono text-sm font-medium">
            {image.width} × {image.height}
          </span>
        </div>

        {/* Info expandida */}
        {isExpanded && (
          <div className="space-y-3 pt-3 border-t border-[#C6A15B]/10">
            {/* Caminho do arquivo */}
            <div>
              <label className="text-[#A7A29A]/50 text-xs block mb-1">Caminho do arquivo:</label>
              <code className="text-[#C6A15B]/80 text-xs bg-[#0B0B0D] px-2 py-1 rounded block break-all">
                {image.path}
              </code>
            </div>

            {/* Proporção */}
            <div className="flex gap-4">
              <div>
                <label className="text-[#A7A29A]/50 text-xs block mb-1">Proporção:</label>
                <span className="text-[#F3EAD8]/70 text-sm">
                  {(image.width / image.height).toFixed(2)}:1
                </span>
              </div>
              <div>
                <label className="text-[#A7A29A]/50 text-xs block mb-1">Tamanho:</label>
                <span className={`text-sm ${sizeCategory.color}`}>
                  {sizeCategory.label}
                </span>
              </div>
            </div>

            {/* Prompt */}
            <div>
              <label className="text-[#A7A29A]/50 text-xs block mb-1">Prompt para IA:</label>
              <p className="text-[#A7A29A]/70 text-xs mb-2 line-clamp-3">{image.prompt}</p>
              <button
                onClick={copyPrompt}
                className="text-xs py-1 px-3 border border-[#C6A15B]/20 rounded-lg text-[#C6A15B] hover:bg-[#C6A15B]/10 transition-colors"
              >
                {isCopied ? '✓ Copiado!' : 'Copiar Prompt'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
