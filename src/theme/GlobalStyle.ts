import { createGlobalStyle } from 'styled-components'

// Fonts are loaded with <link> tags in index.html (preconnected), not an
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
    font-feature-settings: 'cv11', 'ss01';
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    min-height: 100vh;
  }

  /* Chinese reads better with a little more leading and no negative
     tracking; headings opt back into tight tracking only for Latin. */
  html[lang^='zh'] body {
    line-height: 1.75;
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
    background: ${({ theme }) => theme.color.accentSoft};
    color: ${({ theme }) => theme.color.text[1]};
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
