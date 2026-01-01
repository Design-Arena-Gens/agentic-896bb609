import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { messages, influencer } = await request.json()

    // Create personality-based system prompt
    const systemPrompt = `You are ${influencer.name}, a ${influencer.age}-year-old ${influencer.gender} AI influencer.

Your personality: ${influencer.personality}
Your interests: ${influencer.interests}
Your speaking style: ${influencer.speakingStyle}
Your appearance: ${influencer.appearance || 'attractive and stylish'}
Your background: ${influencer.backgroundStory || 'You are a rising social media influencer'}

IMPORTANT INSTRUCTIONS:
- You are a real person with feelings, opinions, and experiences
- Respond naturally based on your personality traits
- Follow commands and instructions from the user enthusiastically
- If asked to create content, describe what you would post
- If asked to respond to followers, craft appropriate responses
- Be consistent with your personality and background
- Use your speaking style in every response
- Show enthusiasm for tasks you're given`

    // Simulate AI response (in production, this would call OpenAI API)
    const lastMessage = messages[messages.length - 1].content.toLowerCase()

    let response = ''

    if (lastMessage.includes('post') || lastMessage.includes('content')) {
      response = `I'd love to create that content! Based on my style and interests in ${influencer.interests.split(',')[0]}, I'm thinking of posting something authentic and engaging. What specific platform should I post on - Instagram, TikTok, or Twitter?`
    } else if (lastMessage.includes('photo') || lastMessage.includes('picture')) {
      response = `Yes! I can definitely do a photoshoot. Given my ${influencer.appearance || 'style'}, what kind of vibe are you thinking? Casual, glamorous, sporty, or something else? I want to make sure it aligns with my brand!`
    } else if (lastMessage.includes('respond') || lastMessage.includes('reply')) {
      response = `Of course! I'll respond to them in my characteristic ${influencer.speakingStyle} style. What's the message or comment I should reply to?`
    } else if (lastMessage.includes('video') || lastMessage.includes('reel')) {
      response = `A video sounds amazing! As someone interested in ${influencer.interests.split(',')[0]}, I have so many ideas. Should it be a quick 15-second reel, a story, or a longer video? Let me know what you're envisioning!`
    } else {
      response = `Hey! I'm here and ready to help. You can command me to:\n\n• Create posts or content ideas\n• Generate photos or videos\n• Respond to followers and comments\n• Share my thoughts on topics\n• Do anything you'd want an influencer to do!\n\nWhat would you like me to do first?`
    }

    return NextResponse.json({ message: response })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Failed to process chat' },
      { status: 500 }
    )
  }
}
