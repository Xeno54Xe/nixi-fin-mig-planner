import { useState } from 'react'

export default function CopyButton({ getText, className = '', children }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      const text = typeof getText === 'function' ? getText() : getText
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (e) {
      console.error('Copy failed', e)
    }
  }

  return (
    <button onClick={handleCopy} className={className}>
      {copied ? 'COPIED ✓' : children}
    </button>
  )
}
