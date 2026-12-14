import styled from 'styled-components'

// Generated cover for a project without a usable screenshot (e.g. an app
// whose public screen is an empty state). Name and category on a soft
// accent-tinted field with a faint dot grid — clean, never a fake UI.

const Frame = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.space[2]};
  padding: ${({ theme }) => theme.space[6]};
  overflow: hidden;
  background:
    radial-gradient(circle at 1px 1px, ${({ theme }) => theme.color.accentBorder} 1px, transparent 0) 0 0 / 18px 18px,
    linear-gradient(135deg, ${({ theme }) => theme.color.accentSoft} 0%, ${({ theme }) => theme.color.surface} 70%);
`

const Name = styled.span`
  font-size: clamp(26px, 3.4vw, 40px);
  font-weight: 700;
  letter-spacing: -0.03em;
  line-height: 1.05;
  color: ${({ theme }) => theme.color.text[1]};
`

const Category = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: ${({ theme }) => theme.color.accentHover};
`

export function ProjectCover({ name, category, label }: { name: string; category: string; label: string }) {
  return (
    <Frame role="img" aria-label={label}>
      <Name aria-hidden="true">{name}</Name>
      <Category aria-hidden="true">{category}</Category>
    </Frame>
  )
}
