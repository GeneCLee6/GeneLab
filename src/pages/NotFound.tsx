import styled from 'styled-components'
import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Section'
import { Button } from '../components/ui/Button'
import { ArrowLeftIcon } from '../components/ui/icons'
import { useI18n } from '../i18n/useI18n'
import { useDocumentMeta } from '../hooks/useDocumentMeta'

const Wrap = styled.div`
  padding: ${({ theme }) => theme.space[10]} 0;
  text-align: center;

  h1 {
    margin: 0 0 ${({ theme }) => theme.space[3]};
    font-size: clamp(32px, 5vw, 44px);
    font-weight: 800;
    letter-spacing: -0.03em;
  }

  p {
    margin: 0 0 ${({ theme }) => theme.space[6]};
    font-size: 17px;
    color: ${({ theme }) => theme.color.text[2]};
  }
`

export function NotFound() {
  const { t } = useI18n()
  useDocumentMeta(t.meta.notFoundTitle)
  return (
    <Container>
      <Wrap>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <Button as={Link} to="/">
          <ArrowLeftIcon />
          {t.notFound.home}
        </Button>
      </Wrap>
    </Container>
  )
}
