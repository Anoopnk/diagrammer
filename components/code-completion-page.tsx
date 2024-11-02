'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import remarkMermaid from 'remark-mermaid'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

export function CodeCompletionPageComponent() {
  const [code, setCode] = useState('')
  const [response, setResponse] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          "Authorization": `Bearer ${process.env.NEXT_PUBLIC_OPENROUTER_API_KEY}`,
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.1-405b-instruct:free",
          messages: [
            { role: "system", content: "You are an AI assistant who will only output in markdown and complete users request. Do not give more text than necessary." },
            { role: "user", content: code }
          ],
          temperature: 0.4,
          max_tokens: -1,
          stream: false
        }),
      })
      const data = await res.json()
      setResponse(data.choices[0].message.content)
    } catch (error) {
      console.error('Error:', error)
      setResponse('An error occurred while fetching the response.')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold">AI Code Completion</h1>
      </header>
      <main className="flex-grow flex">
        <div className="w-1/3 p-4 border-r">
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter your code here..."
            className="w-full h-40 mb-4"
          />
          <Button onClick={handleSubmit} disabled={isLoading}>
            {isLoading ? 'Submitting...' : 'Submit'}
          </Button>
        </div>
        <div className="w-2/3 p-4">
          <ReactMarkdown 
            className="prose dark:prose-invert max-w-none"
            remarkPlugins={[remarkGfm, remarkMermaid]}
          >
            {response}
          </ReactMarkdown>
        </div>
      </main>
    </div>
  )
}
