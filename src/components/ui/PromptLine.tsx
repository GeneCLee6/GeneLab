import { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'

// A small "prompt → answer" exchange in the hero. The answer streams in token
// by token, the way a model response does, once, after the hero has settled.
// Under prefers-reduced-motion the full answer is there from the start.
// Screen readers get the plain question and answer; the animated copy is
// hidden from them so it is not read out a word at a time.

const blink = keyframes`
  50% { opacity: 0; }
`

const Box = styled.div`
  position: relative;
  max-width: 560px;
  margin-top: ${({ theme }) => theme.space[6]};
  padding: 14px 16px 15px;
  border: 1px solid ${({ theme }) => theme.color.border};
  border-left: 2px solid ${({ theme }) => theme.color.accent};
  border-radius: 0 ${({ theme }) => theme.radius.sm} ${({ theme }) => theme.radius.sm} 0;
  background: ${({ theme }) => theme.color.surface};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 13.5px;
  line-height: 1.6;
`

const Q = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.color.text[3]};

  span {
    margin-right: 8px;
    color: ${({ theme }) => theme.color.accent};
  }
`

const A = styled.p`
  margin: 6px 0 0;
  color: ${({ theme }) => theme.color.text[1]};

  > span:first-child {
    margin-right: 8px;
    color: ${({ theme }) => theme.color.text[3]};
  }

  /* The rest of the answer is laid out but not yet visible, so the box has
     its final size from the start and nothing reflows while it streams. */
  > span:last-child {
    color: transparent;
  }

  i {
    display: inline-block;
    width: 7px;
    height: 1.05em;
    margin-left: 2px;
    vertical-align: -0.15em;
    background: ${({ theme }) => theme.color.accent};
    animation: ${blink} 1.1s steps(1) infinite;
  }
`

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function PromptLine({ label, question, answer }: { label: string; question: string; answer: string }) {
  // Words and the spaces after them, so the text reflows exactly as it will
  // end up while it streams.
  const tokens = answer.match(/\S+\s*/g) ?? [answer]
  const [shown, setShown] = useState(() => (reducedMotion() ? tokens.length : 0))

  useEffect(() => {
    if (shown >= tokens.length) return
    // First token waits for the hero entrance; then a steady, slightly
    // uneven cadence.
    const delay = shown === 0 ? 1100 : 45 + ((shown * 37) % 60)
    const t = window.setTimeout(() => setShown((n) => n + 1), delay)
    return () => window.clearTimeout(t)
  }, [shown, tokens.length])

  return (
    <Box>
      <p className="visually-hidden">
        {question} {answer}
      </p>
      <Q aria-hidden="true">
        <span>{label} ›</span>
        {question}
      </Q>
      <A aria-hidden="true">
        <span>→</span>
        {tokens.slice(0, shown).join('')}
        <i />
        <span>{tokens.slice(shown).join('')}</span>
      </A>
    </Box>
  )
}
