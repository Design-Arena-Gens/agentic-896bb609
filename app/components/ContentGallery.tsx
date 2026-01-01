'use client'

import { useState } from 'react'
import { Image as ImageIcon, Loader, Sparkles } from 'lucide-react'

interface ContentGalleryProps {
  influencer: any
}

export default function ContentGallery({ influencer }: ContentGalleryProps) {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [prompt, setPrompt] = useState('')

  const generateImage = async () => {
    if (!prompt.trim()) return

    setLoading(true)
    try {
      const response = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          influencer,
          prompt,
        }),
      })

      const data = await response.json()
      if (data.imageUrl) {
        setImages((prev) => [data.imageUrl, ...prev])
      }
    } catch (error) {
      console.error('Error generating image:', error)
    } finally {
      setLoading(false)
      setPrompt('')
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white mb-2">Content Gallery</h2>
        <p className="text-gray-300">Generate AI photos and content for your influencer</p>
      </div>

      {/* Image Generator */}
      <div className="bg-white/20 rounded-xl p-6 border border-white/30">
        <h3 className="text-white font-bold mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Generate New Content
        </h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`Describe content for ${influencer.name} (e.g., "at the beach in summer dress", "in gym workout outfit")`}
            className="flex-1 px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />
          <button
            onClick={generateImage}
            disabled={loading}
            className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 flex items-center gap-2"
          >
            {loading ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <ImageIcon className="w-5 h-5" />
                Generate
              </>
            )}
          </button>
        </div>
      </div>

      {/* Gallery */}
      {images.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className="bg-white/10 rounded-xl overflow-hidden border border-white/30 hover:scale-105 transition-transform"
            >
              <img
                src={image}
                alt={`Generated content ${index + 1}`}
                className="w-full h-64 object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <ImageIcon className="w-16 h-16 text-white/50 mx-auto mb-4" />
          <p className="text-white/70 text-lg">
            No content yet. Generate your first image above!
          </p>
        </div>
      )}
    </div>
  )
}
