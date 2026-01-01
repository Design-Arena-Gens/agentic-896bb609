'use client'

import { useState } from 'react'
import { Sparkles, User, MessageSquare, Image as ImageIcon, Video, Settings, Wand2 } from 'lucide-react'
import CreateInfluencer from './components/CreateInfluencer'
import ChatInterface from './components/ChatInterface'
import ContentGallery from './components/ContentGallery'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'create' | 'chat' | 'content'>('create')
  const [influencer, setInfluencer] = useState<any>(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center py-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-10 h-10 text-yellow-400" />
            <h1 className="text-5xl font-bold text-white">AI Influencer Studio</h1>
          </div>
          <p className="text-gray-300 text-lg">
            Create your personalized AI influencer - fully customizable personality, appearance, and behavior
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setActiveTab('create')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'create'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20'
            }`}
          >
            <Wand2 className="w-5 h-5" />
            Create Avatar
          </button>
          <button
            onClick={() => setActiveTab('chat')}
            disabled={!influencer}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'chat'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            Chat
          </button>
          <button
            onClick={() => setActiveTab('content')}
            disabled={!influencer}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'content'
                ? 'bg-white text-purple-900 shadow-lg scale-105'
                : 'bg-white/10 text-white hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed'
            }`}
          >
            <ImageIcon className="w-5 h-5" />
            Content Gallery
          </button>
        </div>

        {/* Content Area */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 min-h-[600px]">
          {activeTab === 'create' && (
            <CreateInfluencer onInfluencerCreated={setInfluencer} />
          )}
          {activeTab === 'chat' && influencer && (
            <ChatInterface influencer={influencer} />
          )}
          {activeTab === 'content' && influencer && (
            <ContentGallery influencer={influencer} />
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white">
            <User className="w-10 h-10 mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">Custom Personality</h3>
            <p className="text-gray-300">
              Define personality traits, speaking style, interests, and behavioral patterns
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white">
            <Video className="w-10 h-10 mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">AI-Generated Content</h3>
            <p className="text-gray-300">
              Create realistic photos, videos, and social media content automatically
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white">
            <Settings className="w-10 h-10 mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">Full Control</h3>
            <p className="text-gray-300">
              Command your AI influencer to perform tasks, respond to followers, create content
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
