import { Fragment } from 'react'

// Renders copy with `*word*` markup as <em>, so titles in src/content/site.ts
// can carry one italic word without JSX in the content file.
export function Emph({ text }: { text: string }) {
  return (
    <>
      {text.split('*').map((part, i) => (i % 2 === 1 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))}
    </>
  )
}

