'use client'

import { useState, useRef, useEffect, FormEvent } from 'react'

type Message = {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const SUGGESTED_PROMPTS = [
  'How do I prepare for placement interviews?',
  'Explain Big O notation in simple terms',
  'Tips for writing a great resume?',
  'How to learn DSA effectively?',
]

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  async function sendMessage(messageText: string) {
    if (!messageText.trim() || loading) return

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: messageText,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageText,
          history: messages.slice(-6),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to get response')
      }

      const data = await response.json()

      if (data.error) {
        throw new Error(data.error)
      }

      const assistantMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: data.reply,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    sendMessage(input)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  function clearChat() {
    setMessages([])
    setError(null)
  }

  return (
    <main className="animated-gradient min-h-screen">
      {/* Ambient glow effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 backdrop-blur-xl bg-black/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden ring-2 ring-yellow-400/40 flex-shrink-0">
              <img
                src="/wegrad-logo-circle.png"
                alt="WeGrad logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h1 className="text-white font-semibold text-lg leading-tight">
                WeGrad AI
              </h1>
              <p className="text-cyan-400 text-xs">
                Career Counselor for Engineers
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-2 text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-soft" />
              Online
            </span>
            {messages.length > 0 && (
              <button
                onClick={clearChat}
                className="text-white/60 hover:text-white text-sm px-3 py-1.5 rounded-lg hover:bg-white/5 transition"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Chat container */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 pb-32">
        {messages.length === 0 ? (
          /* Welcome screen */
          <div className="pt-12 sm:pt-20 animate-fade-in">
            <div className="text-center mb-12">
              <div className="inline-block mb-6">
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-2 ring-4 ring-yellow-400/30 glow-cyan">
                  <img
                    src="/wegrad-logo-circle.png"
                    alt="WeGrad logo"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 leading-tight">
                Your <span className="gradient-text">AI Career</span>
                <br />
                Counselor
              </h2>
              <p className="text-white/60 text-lg max-w-md mx-auto">
                Get instant guidance on placements, DSA, resumes,
                and career growth — built for Indian engineering
                students.
              </p>
            </div>

            {/* Suggested prompts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(prompt)}
                  className="glass-card text-left p-4 rounded-2xl hover:border-cyan-500/40 hover:bg-white/[0.06] transition-all duration-200 group"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-cyan-400 mt-0.5 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                    <span className="text-white/90 text-sm leading-relaxed">
                      {prompt}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Footer credit */}
            <div className="text-center mt-12">
              <p className="text-white/30 text-xs">
                Built by{' '}
                <a
                  href="https://www.fiverr.com"
                  className="text-cyan-400/60 hover:text-cyan-400 transition"
                >
                  Mohan Pardhi
                </a>{' '}
                · Powered by OpenAI
              </p>
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="pt-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 animate-slide-up ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="flex-shrink-0 w-9 h-9 rounded-full overflow-hidden ring-1 ring-yellow-400/40">
                    <img
                      src="/wegrad-logo-circle.png"
                      alt="WeGrad"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div
                  className={`max-w-[80%] sm:max-w-[70%] ${
                    message.role === 'user'
                      ? 'bg-gradient-to-br from-cyan-600 to-cyan-700 text-white'
                      : 'glass-card text-white/95'
                  } px-4 py-3 rounded-2xl ${
                    message.role === 'user'
                      ? 'rounded-tr-md'
                      : 'rounded-tl-md'
                  }`}
                >
                  <div className="whitespace-pre-wrap text-sm sm:text-base leading-relaxed">
                    {message.content}
                  </div>
                  <div
                    className={`text-xs mt-1.5 ${
                      message.role === 'user'
                        ? 'text-cyan-100/70'
                        : 'text-white/40'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </div>
                </div>

                {message.role === 'user' && (
                  <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-sm">
                    👤
                  </div>
                )}
              </div>
            ))}

            {/* Loading indicator */}
            {loading && (
              <div className="flex gap-3 animate-fade-in">
                <div className="flex-shrink-0 w-9 h-9 rounded-full overflow-hidden ring-1 ring-yellow-400/40">
                  <img
                    src="/wegrad-logo-circle.png"
                    alt="WeGrad"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="glass-card px-4 py-3 rounded-2xl rounded-tl-md">
                  <div className="flex gap-1.5">
                    <span className="typing-dot w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-cyan-400" />
                    <span className="typing-dot w-2 h-2 rounded-full bg-cyan-400" />
                  </div>
                </div>
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="glass-card border-red-500/20 bg-red-500/5 px-4 py-3 rounded-2xl text-red-300 text-sm animate-fade-in">
                ⚠️ {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input bar (fixed at bottom) */}
      <div className="fixed bottom-0 inset-x-0 z-20 bg-gradient-to-t from-black/80 via-black/60 to-transparent pt-8 pb-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="relative">
            <div className="glass-card rounded-2xl p-2 flex items-end gap-2 focus-within:border-cyan-500/40 transition-colors">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask me anything about your career..."
                rows={1}
                disabled={loading}
                className="flex-1 bg-transparent text-white placeholder-white/40 px-3 py-2 outline-none resize-none max-h-32 scrollbar-custom"
                style={{
                  minHeight: '40px',
                  height: 'auto',
                }}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 disabled:from-white/10 disabled:to-white/5 disabled:cursor-not-allowed flex items-center justify-center text-white transition-all duration-200 hover:scale-105 active:scale-95"
                aria-label="Send message"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <p className="text-white/30 text-xs text-center mt-2">
              Press Enter to send · Shift + Enter for new line
            </p>
          </form>
        </div>
      </div>
    </main>
  )
}
