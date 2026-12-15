import { createGlobalStyle } from 'styled-components'

// Fonts are self-hosted through @fontsource and imported in main.tsx, not an
// @import here: an @import inside a runtime-injected stylesheet is fetched
// late and styled-components warns about it.
export const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
  }

  html {
    color-scheme: light;
    scroll-behavior: smooth;
    /* Sticky header height, so anchor jumps (#work, #about) do not land
       underneath it. */
    scroll-padding-top: 72px;
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.color.bg};
    color: ${({ theme }) => theme.color.text[2]};
    font-family: ${({ theme }) => theme.font.sans};
    font-size: ${({ theme }) => theme.size.md};
    line-height: 1.65;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
  }

  h1, h2, h3 {
    margin: 0;
    color: ${({ theme }) => theme.color.text[1]};
    font-weight: 600;
    text-wrap: balance;
  }

  p {
    text-wrap: pretty;
  }

  img {
    max-width: 100%;
    display: block;
  }

  a {
    color: ${({ theme }) => theme.color.text[1]};
    text-decoration: underline;
    text-decoration-color: ${({ theme }) => theme.color.borderStrong};
    text-decoration-thickness: 1px;
    text-underline-offset: 3px;
    transition: color 0.15s ease, text-decoration-color 0.15s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.color.accent};
    text-decoration-color: currentColor;
  }

  /* Visible keyboard focus on every interactive element. */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.color.accent};
    outline-offset: 3px;
    border-radius: 2px;
  }

  ::selection {
    background: ${({ theme }) => theme.color.accent};
    color: ${({ theme }) => theme.color.onAccent};
  }

  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    html {
      scroll-behavior: auto;
    }

    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
`
