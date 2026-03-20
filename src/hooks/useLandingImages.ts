'use client'

import { useState, useEffect } from 'react'

// Default Unsplash images as fallbacks
const DEFAULT_IMAGES: Record<string, string> = {
  'landing-hero': 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=80',
  'landing-identidade': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
  'landing-teoria': 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80',
  'landing-diferenciacao': 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1920&q=80',
  'landing-esferium': 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&q=80',
  'landing-fit': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80',
  'landing-jornada': 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&q=80',
  'landing-filhos-fogo': 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?w=1920&q=80',
  'landing-cta-final': 'https://images.unsplash.com/photo-1464802686167-b939a6910659?w=1920&q=80',
}

let cachedImages: Record<string, string> | null = null

export function useLandingImages() {
  const [images, setImages] = useState<Record<string, string>>(cachedImages || DEFAULT_IMAGES)
  const [loading, setLoading] = useState(!cachedImages)

  useEffect(() => {
    if (cachedImages) return

    const fetchImages = async () => {
      try {
        const res = await fetch('/api/landing/images')
        const json = await res.json()

        if (json.success && json.data) {
          const imageMap: Record<string, string> = { ...DEFAULT_IMAGES }
          json.data.forEach((item: { id: string; url: string }) => {
            imageMap[item.id] = item.url
          })
          cachedImages = imageMap
          setImages(imageMap)
        }
      } catch {
        // Use defaults silently
      } finally {
        setLoading(false)
      }
    }

    fetchImages()
  }, [])

  return { images, loading }
}

export function getLandingImageUrl(imageId: string): string {
  return cachedImages?.[imageId] || DEFAULT_IMAGES[imageId] || ''
}
