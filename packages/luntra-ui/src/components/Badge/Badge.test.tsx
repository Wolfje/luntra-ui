import { render, screen } from '@testing-library/react'
import { Check } from 'lucide-react'
import { expect, test } from 'vitest'
import { axe } from '../../../test/axe'
import { Badge } from './Badge'

test('shows a short status in each variant', async () => {
  const { container } = render(
    <>
      <Badge>Draft</Badge>
      <Badge variant="info">In review</Badge>
      <Badge variant="success">
        <Check aria-hidden />
        Live
      </Badge>
      <Badge variant="warning">Delayed</Badge>
      <Badge variant="destructive" className="uppercase">
        Failed
      </Badge>
    </>,
  )
  expect(screen.getByText('Draft').className).toContain('bg-sunken')
  expect(screen.getByText('In review').className).toContain('text-primary-ink')
  expect(screen.getByText('Live').querySelector('svg')).toBeTruthy()
  expect(screen.getByText('Delayed').className).toContain('text-warning')
  expect(screen.getByText('Failed').className).toContain('text-danger')
  expect(screen.getByText('Failed').className).toContain('uppercase')
  expect(await axe(container)).toHaveNoViolations()
})
