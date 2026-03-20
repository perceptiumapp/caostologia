import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

// Default Unsplash fallback images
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

export async function GET() {
  try {
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const { data, error } = await supabase
      .from('landing_images')
      .select('*')

    if (error) {
      // Table might not exist yet -- return defaults
      return NextResponse.json({
        success: true,
        data: Object.entries(DEFAULT_IMAGES).map(([id, url]) => ({ id, url }))
      })
    }

    // Merge with defaults
    const merged = Object.entries(DEFAULT_IMAGES).map(([id, defaultUrl]) => {
      const custom = data?.find((d: { image_id: string; url: string }) => d.image_id === id)
      return { id, url: custom?.url || defaultUrl }
    })

    return NextResponse.json({ success: true, data: merged })
  } catch {
    return NextResponse.json({
      success: true,
      data: Object.entries(DEFAULT_IMAGES).map(([id, url]) => ({ id, url }))
    })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { imageId, url } = await request.json()

    if (!imageId || !url) {
      return NextResponse.json({ success: false, error: 'Missing imageId or url' }, { status: 400 })
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    const { error } = await supabase
      .from('landing_images')
      .upsert({ image_id: imageId, url, updated_at: new Date().toISOString() }, { onConflict: 'image_id' })

    if (error) {
      console.error('Error updating landing image:', error)
      return NextResponse.json({ success: false, error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ success: false, error: 'Internal error' }, { status: 500 })
  }
}
