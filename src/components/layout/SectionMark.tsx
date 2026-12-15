import styled from 'styled-components'
import type { ReactNode } from 'react'

// The numbered rule that opens every home-page section:
// "01 — Flagship ............................ Team project · Commercial"

const MarkRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: ${({ theme }) => theme.space[4]};
  margin-bottom: ${({ theme }) => theme.space[7]};
  padding-top: ${({ theme }) => theme.space[3]};
  border-top: 1px solid ${({ theme }) => theme.color.text[1]};
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.color.text[3]};

  b {
    font-weight: 500;
    color: ${({ theme }) => theme.color.accent};
  }

  span:first-child {
    color: ${({ theme }) => theme.color.text[1]};
  }

  @media (max-width: 760px) {
    margin-bottom: ${({ theme }) => theme.space[5]};
  }
`

// "01 — Selected work ........................ 3 projects"
export function SectionMark({ index, label, note }: { index: string; label: string; note?: ReactNode }) {
  return (
    <MarkRow>
      <span>
        <b>{index}</b> — {label}
      </span>
      {note && <span>{note}</span>}
    </MarkRow>
  )
}
