import styled from 'styled-components'

// The one grid every page uses (DESIGN.md §3). A page-width Container; inside
// it, `Grid` rows with a 200px rail (section labels, periods, metadata) and
// the main column. Everything on the site starts on one of those two left
// edges. Below 860px the rail stacks above the main column.

export const NARROW = '860px'

export const Container = styled.div`
  max-width: calc(${({ theme }) => theme.layout.page} + 2 * ${({ theme }) => theme.space[7]});
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.space[7]};

  @media (max-width: 900px) {
    padding: 0 ${({ theme }) => theme.space[6]};
  }

  @media (max-width: 640px) {
    padding: 0 ${({ theme }) => theme.space[5]};
  }
`

export const Grid = styled.div`
  display: grid;
  grid-template-columns: ${({ theme }) => theme.layout.rail} minmax(0, 1fr);
  column-gap: ${({ theme }) => theme.layout.gutter};

  @media (max-width: ${NARROW}) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: ${({ theme }) => theme.space[3]};
  }
`

/** Anything in the main column of a Grid row. */
export const Main = styled.div`
  grid-column: 2;
  min-width: 0;

  @media (max-width: ${NARROW}) {
    grid-column: 1;
  }
`

/** A home-page / case-study section: a hairline, then grid rows. */
export const Section = styled.section`
  margin-top: ${({ theme }) => theme.space[9]};
  padding-top: ${({ theme }) => theme.space[5]};
  border-top: 1px solid ${({ theme }) => theme.color.border};

  @media (max-width: 760px) {
    margin-top: ${({ theme }) => theme.space[8]};
  }
`

/** Section label in the rail. Small, ink, medium weight — never large. */
export const RailLabel = styled.h2`
  font-size: ${({ theme }) => theme.size.xs};
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.01em;
  color: ${({ theme }) => theme.color.text[1]};
  /* Sits on the same first baseline as 17px body text beside it. */
  padding-top: 3px;
`

/** Quiet text in the rail or under a label. */
export const Meta = styled.p`
  margin: 0;
  font-size: ${({ theme }) => theme.size.xs};
  line-height: 1.5;
  color: ${({ theme }) => theme.color.text[3]};
`

/** Body prose in the main column. */
export const Prose = styled.div`
  max-width: ${({ theme }) => theme.layout.measure};

  p {
    margin: 0;
  }

  p + p {
    margin-top: ${({ theme }) => theme.space[4]};
  }
`

/** Mono stack line, e.g. "Python · LangGraph · FastAPI". */
export const Stack = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.font.mono};
  font-size: 12.5px;
  line-height: 1.6;
  color: ${({ theme }) => theme.color.text[3]};
`

/** Page title (case study, resume, 404): the same size as the name on Home. */
export const PageTitle = styled.h1`
  font-size: ${({ theme }) => theme.size.xxl};
  font-weight: 600;
  line-height: 1.1;
  letter-spacing: -0.03em;

  @media (max-width: 640px) {
    font-size: 38px;
  }
`

/** The serif voice: hero intro, case-study lede, closing line. */
export const Lede = styled.p`
  margin: ${({ theme }) => theme.space[4]} 0 0;
  max-width: 40ch;
  font-family: ${({ theme }) => theme.font.serif};
  font-size: ${({ theme }) => theme.size.xl};
  line-height: 1.4;
  color: ${({ theme }) => theme.color.text[1]};

  @media (max-width: 640px) {
    font-size: 21px;
  }
`

/** Label / value rows divided by hairlines (skills, key facts, contacts). */
export const DefList = styled.dl`
  margin: 0;
  max-width: ${({ theme }) => theme.layout.measure};

  > div {
    display: grid;
    grid-template-columns: 136px minmax(0, 1fr);
    gap: ${({ theme }) => theme.space[4]};
    padding: ${({ theme }) => theme.space[2]} 0;
    border-top: 1px solid ${({ theme }) => theme.color.border};
    font-size: ${({ theme }) => theme.size.sm};
    line-height: 1.6;

    @media (max-width: 480px) {
      grid-template-columns: minmax(0, 1fr);
      gap: 0;
    }
  }

  > div:first-child {
    border-top: none;
    padding-top: 0;
  }

  dt {
    font-weight: 500;
    color: ${({ theme }) => theme.color.text[1]};
  }

  dd {
    margin: 0;
    overflow-wrap: anywhere;
  }
`

/** Bullet list with short dashes (what Gene built, resume bullets). */
export const DashList = styled.ul`
  margin: 0;
  padding: 0;
  list-style: none;
  max-width: ${({ theme }) => theme.layout.measure};

  li {
    position: relative;
    padding-left: 18px;
    font-size: ${({ theme }) => theme.size.sm};
    line-height: 1.6;
  }

  li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 0.8em;
    width: 7px;
    height: 1px;
    background: ${({ theme }) => theme.color.text[3]};
  }

  li + li {
    margin-top: ${({ theme }) => theme.space[2]};
  }
`

/** A row of text links (see components/ui/TextLink.tsx). */
export const LinkRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: ${({ theme }) => theme.space[5]};
  row-gap: ${({ theme }) => theme.space[2]};
  font-size: ${({ theme }) => theme.size.sm};
  font-weight: 500;
`
