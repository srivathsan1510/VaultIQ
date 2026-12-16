
import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ShieldCheck,
  MessageSquare,
  ArrowRight,
  RefreshCw,
} from 'lucide-react'

interface Message {
  id: number
  role: 'user' | 'assistant'
  content: string
}

const suggestions = [
  'Summarise the employee handbook.',
  'What is our data security policy?',
  'Explain the employee leave policy.',
  'Find the onboarding requirements.',
]

export default function Assistant() {
  const [question, setQuestion] = useState('')
const [messages, setMessages] = useState<Message[]>([])
const nextMessageId = useRef(0)

  
function sendMessage(text: string) {
  const content = text.trim()

  if (!content) return

  const userId = nextMessageId.current++
  const assistantId = nextMessageId.current++

  setMessages((previous) => [
    ...previous,
    {
      id: userId,
      role: 'user',
      content,
    },
    {
      id: assistantId,
      role: 'assistant',
      content:
        'Your question has been received by the frontend. ' +
        'The document retrieval and AI generation services ' +
        'are not connected yet. Real answers and document ' +
        'citations will become available in Phase 5.',
    },
  ])

  setQuestion('')
}


  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    sendMessage(question)
  }

  function resetConversation() {
    setMessages([])
    setQuestion('')
  }

  return (
    <>
      <div className="page-heading">
        <div>
          <span className="overline">KNOWLEDGE DISCOVERY</span>
          <h1>AI Assistant</h1>
          <p>Interact with your enterprise knowledge base.</p>
        </div>

        <button
          className="button secondary"
          onClick={resetConversation}
        >
          <RefreshCw size={17} />
          New conversation
        </button>
      </div>

      <section className="panel chat-panel">
        <div className="chat-header">
          <div className="feature-icon small">
            <ShieldCheck size={21} />
          </div>
          <div>
            <strong>VaultIQ Assistant</strong>
            <div className="muted small-text">
              Frontend demonstration mode
            </div>
          </div>
          <span className="tag">AI not connected</span>
        </div>

        <div className="chat-body" aria-live="polite">
          {messages.length === 0 ? (
            <div className="chat-welcome">
              <div className="showcase-icon">
                <ShieldCheck size={38} />
              </div>

              <h2>How can I help you today?</h2>

              <p className="muted">
                Ask questions, explore documents and
                discover organisational insights.
              </p>

              <div className="suggestion-grid">
                {suggestions.map((suggestion) => (
                  <button
                    className="suggestion"
                    key={suggestion}
                    onClick={() => sendMessage(suggestion)}
                  >
                    <MessageSquare size={18} />
                    <span>{suggestion}</span>
                    <ArrowRight size={15} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="message-list">
              {messages.map((message) => (
                <div
                  className={`message ${message.role}`}
                  key={`${message.id}-${message.role}`}
                >
                  <span className="message-label">
                    {message.role === 'user'
                      ? 'You'
                      : 'VaultIQ · System notice'}
                  </span>

                  <div className="message-content">
                    {message.content}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <div className="chat-input">
            <input
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder="Ask anything about your documents..."
              aria-label="Your question"
              maxLength={2000}
            />

            <button
              className="button primary"
              type="submit"
              disabled={!question.trim()}
            >
              Send
              <ArrowRight size={17} />
            </button>
          </div>

          <p className="chat-disclaimer">
            Demonstration only. AI generation and citations
            will be connected in Phase 5.
          </p>
        </form>
      </section>
    </>
  )
}
