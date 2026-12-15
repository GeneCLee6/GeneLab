import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { ArrowLeftIcon } from '../components/ui/icons'
import { site } from '../content/site'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const Wrap = styled.div`
  padding: ${({ theme }) => theme.space[10]} 0;
  text-align: center;

  h1 {
    margin: 0 0 ${({ theme }) => theme.space[3]};
    font-size: clamp(40px, 6vw, 64px);
    font-weight: 340;
    letter-spacing: -0.025em;
  }

  p {
    margin: 0 0 ${({ theme }) => theme.space[6]};
    font-size: 17px;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

export function NotFound() {
  useDocumentMeta(site.meta.notFoundTitle)
  return (
    <Container>
      <Wrap>
        <h1>{site.notFound.title}</h1>
        <p>{site.notFound.text}</p>
        <Button as={Link} to="/">
          <ArrowLeftIcon />
          {site.notFound.home}
        </Button>
      </Wrap>
    </Container>
  )
}
