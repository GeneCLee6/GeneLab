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
    scroll-padding-top: 80px;
    -webkit-text-size-adjust: 100%;
  }

  body {
    margin: 0;
    background: ${({ theme }) => theme.color.bg};
    color: ${({ theme }) => theme.color.text[1]};
    font-family: ${({ theme }) => theme.font.sans};
    font-feature-settings: 'cv11', 'ss03';
    line-height: 1.6;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
  }

  h1, h2, h3 {
    font-family: ${({ theme }) => theme.font.display};
    font-weight: 400;
    /* Fraunces: let the optical size follow the font size, so display cuts
       get the fine hairlines and text cuts stay sturdy. */
    font-optical-sizing: auto;
    text-wrap: balance;
  }

  em {
    font-style: italic;
  }

  img {
    max-width: 100%;
    display: block;
  }

  a {
    color: ${({ theme }) => theme.color.accent};
    text-decoration: none;
    transition: color 0.18s ease;
  }

  a:hover {
    color: ${({ theme }) => theme.color.accentHover};
  }

  /* Visible keyboard focus on every interactive element. */
  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.color.accent};
    outline-offset: 3px;
    border-radius: 4px;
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
