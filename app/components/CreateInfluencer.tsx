'use client'

import { useState } from 'react'
import { Sparkles, User } from 'lucide-react'

interface CreateInfluencerProps {
  onInfluencerCreated: (influencer: any) => void
}

export default function CreateInfluencer({ onInfluencerCreated }: CreateInfluencerProps) {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: 'female',
    ethnicity: 'diverse',
    personality: '',
    interests: '',
    speakingStyle: '',
    appearance: '',
    backgroundStory: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onInfluencerCreated(formData)
    alert('AI Influencer created successfully! Go to Chat tab to interact.')
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Create Your AI Influencer</h2>
        <p className="text-gray-300">Customize every aspect of your AI avatar</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Basic Info */}
          <div>
            <label className="block text-white font-semibold mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Enter influencer name"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              placeholder="Age"
            />
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="non-binary">Non-binary</option>
            </select>
          </div>

          <div>
            <label className="block text-white font-semibold mb-2">Ethnicity</label>
            <select
              name="ethnicity"
              value={formData.ethnicity}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-white/20 text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            >
              <option value="diverse">Diverse</option>
              <option value="asian">Asian</option>
              <option value="african">African</option>
              <option value="caucasian">Caucasian</option>
              <option value="hispanic">Hispanic</option>
              <option value="middle-eastern">Middle Eastern</option>
            </select>
          </div>
        </div>

        {/* Appearance */}
        <div>
          <label className="block text-white font-semibold mb-2">Physical Appearance</label>
          <textarea
            name="appearance"
            value={formData.appearance}
            onChange={handleChange}
            rows={3}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Describe physical features: height, build, hair color/style, eye color, style of dress, etc."
          />
        </div>

        {/* Personality */}
        <div>
          <label className="block text-white font-semibold mb-2">Personality Traits</label>
          <textarea
            name="personality"
            value={formData.personality}
            onChange={handleChange}
            rows={3}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g., Outgoing, friendly, humorous, confident, compassionate, adventurous..."
          />
        </div>

        {/* Interests */}
        <div>
          <label className="block text-white font-semibold mb-2">Interests & Hobbies</label>
          <textarea
            name="interests"
            value={formData.interests}
            onChange={handleChange}
            rows={3}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g., Fashion, travel, fitness, cooking, gaming, music, technology..."
          />
        </div>

        {/* Speaking Style */}
        <div>
          <label className="block text-white font-semibold mb-2">Speaking Style & Tone</label>
          <textarea
            name="speakingStyle"
            value={formData.speakingStyle}
            onChange={handleChange}
            rows={3}
            required
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="e.g., Casual and friendly, uses emojis, speaks in short sentences, witty, supportive..."
          />
        </div>

        {/* Background Story */}
        <div>
          <label className="block text-white font-semibold mb-2">Background Story</label>
          <textarea
            name="backgroundStory"
            value={formData.backgroundStory}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-400 border border-white/30 focus:outline-none focus:ring-2 focus:ring-yellow-400"
            placeholder="Create a backstory for your influencer: where they're from, their journey, career, achievements..."
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-4 rounded-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-5 h-5" />
          Create AI Influencer
        </button>
      </form>
    </div>
  )
}
