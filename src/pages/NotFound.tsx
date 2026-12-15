import styled from 'styled-components'
import { Container, Grid, Main, PageTitle } from '../components/layout/Section'
import { PageLink } from '../components/ui/TextLink'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const Wrap = styled(Grid)`
  padding: ${({ theme }) => theme.space[9]} 0 ${({ theme }) => theme.space[8]};

  p {
    margin: ${({ theme }) => theme.space[3]} 0 ${({ theme }) => theme.space[5]};
  }
`

export function NotFound() {
  useDocumentMeta(site.meta.notFoundTitle)
  return (
    <Container>
      <Wrap>
        <Main>
          <PageTitle>{site.notFound.title}</PageTitle>
          <p>{site.notFound.text}</p>
          <PageLink to="/">{site.notFound.home}</PageLink>
        </Main>
      </Wrap>
    </Container>
  )
}
