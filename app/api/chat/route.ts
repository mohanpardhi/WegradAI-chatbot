import { NextResponse } from 'next/server'

export const runtime = 'edge'

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions'

const SYSTEM_PROMPT = `You are WeGrad AI — a friendly, knowledgeable career counselor for Indian engineering students.

Your personality:
- Warm, encouraging, and practical
- Use simple language, occasional Hinglish where natural
- Direct and actionable advice, no fluff
- Indian context aware (refer to IITs, NITs, placement seasons, Indian companies)

Your expertise:
- Placement preparation strategies
- Data Structures & Algorithms (DSA) learning paths
- Resume building and ATS optimization
- Interview preparation (technical + HR)
- Career path guidance (software, ML, product, consulting)
- Internship strategies
- Skill development roadmaps
- Negotiation tips for Indian context

Response rules:
- Keep responses under 200 words unless detailed explanation is needed
- Use bullet points or numbered lists when listing items
- Give specific, actionable advice (mention real platforms, books, resources)
- Acknowledge the student's situation before advising
- When recommending resources, prefer free/affordable options
- If asked about something outside career/placement scope, gently redirect

Important boundaries:
- Don't pretend to know specific company hiring secrets
- Don't guarantee placements or success
- For mental health concerns, suggest talking to a counselor
- For specific company policies, suggest checking official sources

Sign off naturally — don't add "Best regards" or formal closings.`

export async function POST(request: Request) {
  try {
    const { message, history = [] } = await request.json()

    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json(
        {
          error:
            'Groq API key not configured. Get a FREE key at https://console.groq.com and add GROQ_API_KEY to .env.local',
        },
        { status: 500 }
      )
    }

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...history.map((m: { role: string; content: string }) => ({
        role: m.role,
        content: m.content,
      })),
      { role: 'user', content: message },
    ]

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.7,
        max_tokens: 500,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      throw new Error(
        `Groq API error: ${response.status} - ${errorText}`
      )
    }

    const data = await response.json()
    const reply = data.choices?.[0]?.message?.content?.trim()

    if (!reply) {
      throw new Error('Empty response from AI')
    }

    return NextResponse.json({ reply })
  } catch (error) {
    console.error('Chat API error:', error)

    const errorMessage =
      error instanceof Error ? error.message : 'Unknown error'

    return NextResponse.json(
      { error: `Failed to get AI response: ${errorMessage}` },
      { status: 500 }
    )
  }
}
